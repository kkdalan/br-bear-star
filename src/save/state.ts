import {
  galleryFree,
  upperY,
  walkGallery,
} from "../world/regions/crown/upperFloor";
import { quests, restoreQuests, type QuestSave } from "../world/quests";
import { behindVines } from "../world/thicket";
import {
  chapter,
  guardian,
  insideHollow,
  restoreChapter,
} from "../world/chapter";
import type { Counts } from "../items/supplies";
import type { SavedVitals } from "../characters/vitals";
import type { Loadout } from "../items/wardrobe";
import { bankContains } from "../physics/clouds";
import { migrateCoasts } from "./continent";
import { migrateTrails } from "./trails";
import { readStored, writeStored } from "./storage";
import type { GameClock } from "../environment/clock";
import { Vector3 } from "three";
import { navigable, useLayer } from "../world/archipelago/regions";
import { heightAt } from "../world/layout";
import { free, move } from "../physics/move";
import { savedLayer, type Journal, type OtherPages } from "../world/journal";
import type { Layer } from "../world/regions/types";
import type { Actor } from "../characters/controller";

type Position = [number, number, number];
type Save = {
  quests?: QuestSave;
  chapterStep?: number;
  crossedHollow?: boolean;
  active: string;
  points: Record<string, Position>;
  names?: Record<string, string>;
  supplyProgress?: Record<string, number>;
  wallets?: Record<string, import("../characters/wallet").PersonalState>;
  supplies?: Record<string, Counts>;
  potionPack?: boolean;
  vitals?: Record<string, SavedVitals>;
  outfits?: Record<string, Loadout>;
  explored?: number[];
  gridRadius?: number;
  minutes?: number;
  watchPinned?: boolean;
  layers?: Record<string, Layer>;
  swimHeight?: Record<string, number>;
  waterReturns?: Record<string, Actor["waterReturn"]>;
  cloudWalkers?: string[];
  palaceGuests?: string[];
  otherPages?: OtherPages;
};
// An elevated save may lie over open water. Restore it on the bank only
// when both the saved flag and the actual winding corridor agree.
function savedSpot(data: Save | undefined, id: string) {
  const point = data?.points[id];
  const layer = savedLayer(data?.layers?.[id]);
  if (
    !Array.isArray(point) ||
    point.length !== 3 ||
    !point.every(Number.isFinite)
  )
    return;
  const onCloud =
    layer === "surface" &&
    Array.isArray(data?.cloudWalkers) &&
    data.cloudWalkers.includes(id) &&
    bankContains(point[0], point[1]);
  // Older saves may lie between the safe walking lane and the edge of
  // a plank. Keep those coordinates for move() to resolve against the rail.
  if (onCloud || navigable(point[0], point[1], layer, 0.01))
    return { point, layer, onCloud };
}
function read(): Save | undefined {
  try {
    const data = JSON.parse(readStored("island.v2") || "null");
    if (
      data?.points &&
      typeof data.points === "object" &&
      !Array.isArray(data.points)
    ) {
      if (!data.windingTrail)
        migrateTrails(
          data.points,
          data.layers,
          data.otherPages,
          !!data.longTrails,
        );
      if (!data.continents) migrateCoasts(data);
      return data;
    }
    const old = JSON.parse(readStored("island.v1") || "null");
    if (Array.isArray(old?.points)) {
      return {
        active: old.active === 1 ? "cat" : "bear",
        points: { bear: old.points[0], cat: old.points[1] },
      };
    }
  } catch {
    /* Local storage may be disabled. */
  }
}
export function hasSave(actors: Actor[]) {
  const data = read();
  return actors.some(({ model }) => !!savedSpot(data, model.spec.id));
}
export function save(
  actors: Actor[],
  active: number,
  journal: Journal,
  clock: GameClock,
  mode: "update" | "replace" = "update",
) {
  try {
    const prior = mode === "replace" ? undefined : read(),
      points = { ...prior?.points },
      names = { ...prior?.names },
      layers = { ...prior?.layers };
    const supplyProgress = { ...prior?.supplyProgress };
    const wallets = { ...prior?.wallets };
    const supplies = { ...prior?.supplies };
    const vitals = { ...prior?.vitals };
    const outfits = { ...prior?.outfits };
    const swimHeight = { ...prior?.swimHeight };
    const waterReturns = { ...prior?.waterReturns };
    for (const {
      pos,
      nickname,
      model,
      layer,
      swimming,
      waterReturn,
      vitals: stats,
      wallet,
      supplies: bag,
    } of actors) {
      if (nickname) names[model.spec.id] = nickname;
      supplyProgress[model.spec.id] = bag.progress;
      wallets[model.spec.id] = wallet.snapshot();
      supplies[model.spec.id] = bag.snapshot();
      vitals[model.spec.id] = stats.snapshot();
      outfits[model.spec.id] = model.wardrobe.current;
      waterReturns[model.spec.id] = waterReturn;
      swimHeight[model.spec.id] = swimming.altitude;
      layers[model.spec.id] = layer;
      points[model.spec.id] = [pos.x, pos.z, model.root.rotation.y];
    }
    writeStored(
      "island.v2",
      JSON.stringify({
        quests,
        chapterStep: chapter.step,
        crossedHollow: chapter.crossed,
        continents: 1,
        longTrails: true,
        windingTrail: true,
        palaceGuests: actors
          .filter((a) => a.upstairs)
          .map((a) => a.model.spec.id),
        cloudWalkers: actors
          .filter((a) => a.onCloud)
          .map((a) => a.model.spec.id),
        active: actors[active].model.spec.id,
        points,
        names,
        outfits,
        vitals,
        supplies,
        wallets,
        potionPack: true,
        supplyProgress,
        layers,
        swimHeight,
        waterReturns,
        otherPages: journal.otherPages,
        explored: journal.books.surface.progress,
        gridRadius: journal.books.surface.gridRadius,
        minutes: clock.minutes,
        watchPinned: clock.pinned,
      }),
    );
    return true;
  } catch {
    // Keep playing when storage is unavailable, but never exit on a failed save.
    return false;
  }
}
export function restore(
  actors: Actor[],
  journal: Journal,
  clock: GameClock,
  startOver = false,
) {
  const data = startOver ? undefined : read();
  restoreChapter(data?.chapterStep, data?.crossedHollow);
  restoreQuests(data?.quests);
  clock.restore(data?.minutes, data?.watchPinned);
  journal.restore(data?.explored, data?.gridRadius, data?.otherPages);
  const groups: Record<Layer, Vector3[]> = {
    surface: [],
    underwater: [],
    sky: [],
    stars: [],
  };
  // Saved actors take precedence over newly added characters, in any roster order.
  for (const saved of [true, false])
    for (const actor of actors) {
      const { model, pos } = actor;
      const spot = savedSpot(data, model.spec.id);
      if (!!spot !== saved) continue;
      const nickname = data?.names?.[model.spec.id];
      actor.nickname =
        typeof nickname === "string" ? nickname.trim() : undefined;
      actor.supplies.restore(
        data?.supplies?.[model.spec.id],
        data?.supplyProgress?.[model.spec.id],
      );
      if (!data?.potionPack) actor.supplies.stockPotions();
      actor.wallet.restore(data?.wallets?.[model.spec.id]);
      actor.wallet.apply(model);
      actor.vitals.restore(data?.vitals?.[model.spec.id]);
      model.wardrobe.set(data?.outfits?.[model.spec.id] ?? {});
      actor.layer = spot?.layer ?? "surface";
      actor.onCloud = spot?.onCloud ?? false;
      actor.upstairs = !!(
        spot &&
        actor.layer === "surface" &&
        Array.isArray(data?.palaceGuests) &&
        data.palaceGuests.includes(model.spec.id) &&
        galleryFree(spot.point[0], spot.point[1], 0.035)
      );
      const walkway = actor.upstairs
        ? galleryFree
        : actor.onCloud
          ? bankContains
          : undefined;
      const placed = groups[actor.layer];
      useLayer(actor.layer);
      if (spot) {
        const { point } = spot;
        // Only migrate pre-story saves. A current save can legitimately
        // be inside the vines after a portal trip before the guardian fight.
        if (
          data?.chapterStep === undefined &&
          actor.layer === "surface" &&
          !chapter.crossed &&
          behindVines(point[0], point[1]) &&
          !insideHollow(point[0], point[1])
        )
          pos.set(guardian.x, 0, guardian.z + 16);
        else pos.set(point[0], 0, point[1]);
        model.root.rotation.y = point[2];
      }
      if (!saved) {
        // Keep a little breathing room for long ears when joining an old save.
        for (const friend of placed) {
          const dx = pos.x - friend.x,
            dz = pos.z - friend.z,
            d = Math.hypot(dx, dz);
          if (d < 2.04)
            pos.set(
              friend.x + (d ? dx / d : 1) * 2.08,
              0,
              friend.z + (d ? dz / d : 0) * 2.08,
            );
        }
      }
      if (actor.upstairs) walkGallery(pos, new Vector3(), placed);
      move(pos, new Vector3(), placed, walkway);
      if (!free(pos.x, pos.z, placed, walkway)) {
        // Multiple plushes or scenery may surround a requested spawn point.
        for (let i = 1; i < 24000; i++) {
          const r = 0.36 * Math.sqrt(i),
            a = i * 2.39996;
          const x = pos.x + r * Math.cos(a),
            z = pos.z + r * Math.sin(a);
          if (free(x, z, placed, walkway)) {
            pos.set(x, 0, z);
            break;
          }
        }
      }
      pos.y = actor.upstairs ? upperY : heightAt(pos.x, pos.z, actor.onCloud);
      if (actor.afloat) {
        const pair = data?.waterReturns?.[model.spec.id];
        if (
          Array.isArray(pair) &&
          pair.length === 4 &&
          pair.every(Number.isFinite) &&
          navigable(
            pair[2],
            pair[3],
            actor.submerged ? "surface" : "underwater",
          )
        )
          actor.waterReturn = pair;
        actor.swimming.reset(
          actor.submerged,
          data?.swimHeight?.[model.spec.id],
        );
        pos.y = actor.swimming.float(0, 0, pos.y, actor.submerged);
      }
      placed.push(pos);
      journal.books[actor.layer].visit(
        actor.mapPosition.x,
        actor.mapPosition.z,
      );
    }
  const selected = Math.max(
    0,
    actors.findIndex((a) => a.model.spec.id === data?.active),
  );
  const grown = !!actors[selected].model.wardrobe.current.grown;
  for (const actor of actors) actor.model.wardrobe.setGrown(grown);
  useLayer(actors[selected].layer);
  return selected;
}
