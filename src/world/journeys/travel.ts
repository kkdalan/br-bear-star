import type { PortalStop } from "./portal";
import { berth, embark, landingAt } from "../geography/ferries";
import { MathUtils } from "three";
import { timeSettings } from "../../config/settings";
import type { Actor } from "../../characters/controller";
import type { GameClock } from "../../environment/clock";
import { voyageUI } from "../../ui/voyage";
import { trail } from "../regions/heaven/route";
import { world } from "../regions";
import type { Passage, Point, Region } from "../regions/types";
import { cloudPassage, passages, starPassage } from "../regions/passages";
import { above, below } from "../geography/waterCoordinates";
import { reefWaterline } from "../regions/reef/profile";
import { padPosition } from "./landing";
import { destinations } from "./destinations";

type Journey = {
  to: Region;
  at: Point;
  gate?: Passage;
  boarding?: ReturnType<typeof boardBeam>;
  title?: string;
  elapsed: number;
  ascentProgress?: number;
  landed: boolean;
  fromWaterline: boolean;
};
// Both directions finish the step to the beam centre before the transition,
// including when a diagonal step crossed the rim.
function boardBeam(actor: Actor, gate: Passage) {
  const from = actor.pos.clone();
  const center = padPosition(gate);
  const duration = MathUtils.clamp(
    (1.3 * from.distanceTo(center)) / actor.abilities.walk,
    0.12,
    0.64,
  );
  return (elapsed: number) => {
    const u = Math.min(1, elapsed / duration);
    actor.pos.lerpVectors(from, center, MathUtils.smoothstep(u, 0, 1));
    // Derivative of smoothstep drives the existing foot and turn animation.
    actor.velocity
      .subVectors(center, from)
      .multiplyScalar((6 * u * (1 - u)) / duration);
    return Math.max(0, elapsed - duration);
  };
}

export function travelManager(
  current: () => Actor,
  clock: GameClock,
  stop: (keepDirection?: boolean) => void,
  arrive: (
    region: Region,
    at: Point,
    passage?: Passage,
    fromWaterline?: boolean,
  ) => boolean,
  onStart: (gate?: Passage | "wait") => void,
) {
  let trip: Journey | undefined;
  let ferry: ReturnType<typeof embark> | undefined;
  function harbour() {
    const a = current();
    if (a.layer === "surface" && !a.onCloud) return berth(a.pos.x, a.pos.z);
  }
  const ui = voyageUI(interact);
  const diveGate = passages.find((p) => p.via === "dive")!;
  const riseGate = passages.find((p) => p.from === "reef")!;
  const clearOfLight = new WeakSet<Actor>();
  function crossWater(fromWaterline = false) {
    const a = current();
    const gate = a.submerged ? riseGate : diveGate;
    const region = world.get(gate.to);
    const pair = a.waterReturn;
    const atLanding =
      pair && Math.hypot(a.pos.x - pair[0], a.pos.z - pair[1]) < 0.1;
    const [x, z] = atLanding
      ? [pair[2], pair[3]]
      : a.submerged
        ? above(a.pos.x, a.pos.z)
        : below(a.pos.x, a.pos.z);
    clearOfLight.delete(a);
    start(
      gate.to,
      [x - region.x, z - region.z],
      gate,
      undefined,
      fromWaterline,
    );
  }
  const near = ():
    | { p: Passage; action: "cross" | "midnight" | "dawn" | "resurface" }
    | undefined => {
    const hero = current();
    for (const p of passages) {
      const r = world.get(p.from);
      if (r.layer !== hero.layer) continue;
      const x = hero.pos.x - r.x,
        z = hero.pos.z - r.z;
      const d = Math.hypot(x - p.entrance.x, z - p.entrance.z);
      if (cloudPassage(p)) {
        // Clock changes never strand a walker already on either section.
        if (p.via === "cloud-stairs") {
          if (hero.onCloud && z <= trail.approachEnd)
            return { p, action: "cross" };
          if (!clock.isDawn && !hero.onCloud && d <= 5.65)
            return { p, action: "dawn" };
        } else if (z >= p.entrance.z) return { p, action: "cross" };
        continue;
      }
      if (p.via === "starlight" && clock.period !== "深夜") {
        if (d <= 5.65) return { p, action: "midnight" };
        continue;
      }
      if (p.from === "reef") return { p, action: "resurface" };
      if (p.via === "dive") {
        if (d > p.entrance.r) clearOfLight.add(hero);
        if (!hero.afloat || !clearOfLight.has(hero)) continue;
      }
      if (d > p.entrance.r) continue;
      if (world.passageAt(r.id, [x, z], clock) === p)
        return { p, action: "cross" };
    }
  };
  function start(
    to: string,
    at: Point,
    gate?: Passage,
    title?: string,
    fromWaterline = false,
  ) {
    if (trip) return;
    stop(gate && cloudPassage(gate));
    if (gate !== diveGate && gate !== riseGate) current().ground();
    ui.hint("");
    const boarding =
      gate && starPassage(gate) ? boardBeam(current(), gate) : undefined;
    trip = {
      to: world.get(to),
      at,
      gate,
      title,
      boarding,
      elapsed: 0,
      landed: false,
      fromWaterline,
    };
    ui.fade(0, "#fff6dc");
    onStart(gate);
  }
  function interact() {
    if (trip || ferry || current().airborne) return;
    const route = harbour();
    if (route) {
      stop();
      onStart();
      current().ground();
      ui.hint("");
      ferry = embark(route);
      ui.note(route.from.name + "  →  " + route.to.name, "海上航行中");
      return;
    }
    const site = near();
    if (!site || site.action === "cross") return;
    const { p, action } = site;
    if (action === "resurface") {
      crossWater();
      return;
    }
    stop();
    const dawn = action === "dawn";
    clock.restore(dawn ? timeSettings.dawnMinutes : 0, clock.pinned);
    onStart("wait");
    ui.hint("");
    if (dawn) ui.note("凌晨 " + clock.display, "沿著薄霧中的雲梯往上走");
    else ui.note("深夜 00:00", "朝前走進星光，讓它帶你升空");
  }
  function tick(dt: number, vertical: number): number {
    if (ferry) {
      const a = current(),
        done = ferry.update(dt);
      a.pos.copy(ferry.passenger);
      a.model.root.rotation.y = ferry.yaw;
      if (done) {
        const { from, to } = ferry;
        ferry = undefined;
        const end = world.get(to.id),
          start = world.get(from.id);
        if (arrive(end, landingAt(to, end)))
          ui.note(
            end.name,
            to.id === "shoals"
              ? "潮水繞過岩壁，往礁群深處流去"
              : "沿著小路，開始散步",
          );
        else arrive(start, landingAt(from, start));
      }
      return 0;
    }
    if (!trip) {
      const swimmer = current();
      if (
        swimmer.afloat &&
        (swimmer.submerged
          ? vertical > 0 && swimmer.pos.y >= reefWaterline - 0.01
          : vertical < 0 && swimmer.swimming.diving)
      ) {
        crossWater(!swimmer.submerged);
        return 0;
      }
      const route = harbour();
      if (route && !current().airborne) {
        ui.hint("搭船往" + route.to.name);
        return 0;
      }
      const hero = current(),
        site = near();
      if (!site || hero.airborne) {
        ui.hint("");
        return 0;
      }
      const { p, action } = site;
      if (action === "cross") {
        if (p === diveGate) crossWater();
        else start(p.to, p.exit, p);
        return 0;
      }
      ui.hint(
        action === "dawn"
          ? "等到凌晨"
          : action === "midnight"
            ? "等到深夜"
            : "浮上海面",
      );
      return 0;
    }
    const { gate, to, at } = trip;
    const stars = gate?.via === "starlight";
    const dive = gate?.via === "dive",
      water = dive || gate?.from === "reef";
    trip.elapsed += dt;
    const duration = stars
      ? 5.2
      : water
        ? 1.22
        : gate && cloudPassage(gate)
          ? 1.58
          : 0.67;
    const elapsed = trip.boarding?.(trip.elapsed) ?? trip.elapsed;
    const t = elapsed / duration;
    if (stars && !trip.landed && t < 1) trip.ascentProgress = t;
    if (!trip.landed && t >= 1) {
      if (!arrive(to, at, gate, trip.fromWaterline)) {
        trip = undefined;
        ui.fade(-1, "transparent");
        ui.note("那裡有點擠", "換個地方散步，稍後再來吧");
        return 0;
      }
      trip.boarding = undefined;
      trip.elapsed = elapsed;
      trip.landed = true;
    }
    const fade =
      t < 1
        ? MathUtils.smoothstep(t, stars ? 0.93 : 0.13, 1)
        : 1 - MathUtils.smoothstep(elapsed - duration, 0.06, 0.69);
    ui.fade(fade, water ? "#48b5ce" : stars ? "#fff2bc" : "#fff6e6");
    if (trip.landed && fade <= 0) {
      const hint =
        to.layer === "underwater"
          ? "按住空白鍵上浮　E 下潛　F 直接浮出水面"
          : to.layer === "stars"
            ? "踏上光點逐漸加速，走進星台中央的光圈就能回到地面"
            : to.id === "pines" && !gate
              ? clock.isDawn
                ? "循著林間薄霧往前走，沿雲梯前往神殿"
                : "凌晨 04:30，雲梯會從薄霧中浮現"
              : to.layer === "sky"
                ? "沿雲梯走向神殿，向下拖曳能俯瞰大陸與遠海"
                : "";
      ui.fade(-1, "transparent");
      ui.note(
        water ? (dive ? "潛入水中" : "浮出水面") : (trip.title ?? to.name),
        hint,
      );
      trip = undefined;
      return tick(0, 0);
    }
    // A visual displacement only. Never store a cinematic altitude as a jump.
    return t >= 1
      ? 0
      : MathUtils.smootherstep(t, 0, 1) *
          (stars ? 72 : dive ? -3.6 : gate?.from === "reef" ? 3 : 0);
  }
  return {
    tick,
    interact,
    get cloudDirection() {
      if (!trip?.gate || trip.landed || !cloudPassage(trip.gate)) return 0;
      return trip.gate.from === "heaven" ? 1 : -1;
    },
    get ferry() {
      return ferry;
    },
    get boarding() {
      return !!trip?.boarding;
    },
    get ascentProgress() {
      return trip && !trip.landed ? (trip.ascentProgress ?? 0) : 0;
    },
    get soaring() {
      return trip?.gate?.via === "starlight" && !trip.landed;
    },
    get busy() {
      return !!trip || !!ferry;
    },
    teleport({ region, at, name }: PortalStop) {
      if (trip || ferry) return;
      stop();
      ui.hint("");
      if (!arrive(region, at)) {
        ui.note("這裡沒有空位", "請再選一個地點");
        return;
      }
      clearOfLight.delete(current());
      onStart();
      ui.note(name);
    },
    go(i: number) {
      if (ferry) return;
      const d = destinations[i];
      if (d) start(d.region, d.at, undefined, d.name);
    },
  };
}
