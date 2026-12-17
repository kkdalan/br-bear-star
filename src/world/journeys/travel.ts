import { MathUtils } from "three";
import type { Actor } from "../../characters/controller";
import type { GameClock } from "../../environment/clock";
import { voyageUI } from "../../ui/voyage";
import { world } from "../regions";
import type { Passage, Point, Region } from "../regions/types";
import { passages } from "../regions/passages";
import { landingSpacing, padPosition } from "./landing";
import { destinations } from "./destinations";

type Journey = {
  to: Region;
  at: Point;
  gate?: Passage;
  boarding?: ReturnType<typeof boardBeam>;
  title?: string;
  elapsed: number;
  landed: boolean;
};
// Stop following player input at the edge of the pad. Finish walking into
// the beam before rising, including when a diagonal step crossed the rim.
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
  stop: () => void,
  arrive: (region: Region, at: Point) => boolean,
  approach: (p: Passage) => void,
  onStart: (gate?: Passage | "midnight") => void,
) {
  let trip: Journey | undefined;
  const ui = voyageUI(interact);
  const near = () => {
    const hero = current();
    for (const p of passages) {
      const r = world.get(p.from);
      if (r.layer !== hero.layer) continue;
      const x = hero.pos.x - r.x,
        z = hero.pos.z - r.z;
      const d = Math.hypot(x - p.entrance.x, z - p.entrance.z);
      // Keep the return prompt in reach even in the outer landing slots.
      const reach =
        p.via === "return"
          ? 5.15 + landingSpacing
          : p.via === "cloud-stairs"
            ? 12.2
            : p.via === "dive"
              ? 6.6
              : 5.65;
      if (d <= reach)
        return {
          p,
          inside: world.passageAt(r.id, [x, z], clock) === p,
          wait: p.via === "starlight" && clock.period !== "深夜",
        };
    }
  };
  function start(to: string, at: Point, gate?: Passage, title?: string) {
    if (trip) return;
    stop();
    current().ground();
    ui.hint("");
    const boarding =
      gate?.via === "starlight" ? boardBeam(current(), gate) : undefined;
    trip = {
      to: world.get(to),
      at,
      gate,
      title,
      boarding,
      elapsed: 0,
      landed: false,
    };
    ui.fade(0, "#fff6dc");
    onStart(gate);
  }
  function interact() {
    if (trip || current().airborne) return;
    const site = near();
    if (!site) return;
    const { p, inside, wait } = site;
    if (wait) {
      stop();
      clock.restore(0, clock.pinned);
      onStart("midnight");
      ui.note("深夜 00:00", "朝前走進星光，讓它帶你升空");
    } else if (
      p.via === "return" ||
      inside ||
      (p.via === "dive" && current().afloat)
    )
      start(p.to, p.exit, p);
    else approach(p);
  }
  function tick(dt: number): number {
    if (!trip) {
      const hero = current(),
        site = near();
      if (!site || hero.airborne) {
        ui.hint("");
        return 0;
      }
      const { p, inside, wait } = site;
      if (inside && (p.via === "cloud-stairs" || p.via === "starlight")) {
        start(p.to, p.exit, p);
        return 0;
      }
      ui.hint(
        wait
          ? "等到深夜"
          : p.via === "dive"
            ? "潛入海底皇宮"
            : p.from === "reef"
              ? "浮上海面"
              : p.via === "return"
                ? "回到地面"
                : p.via === "starlight"
                  ? "走進星光"
                  : "登上雲梯",
      );
      return 0;
    }
    const { gate, to, at } = trip;
    const stars = gate?.via === "starlight";
    const dive = gate?.via === "dive",
      water = dive || gate?.from === "reef";
    trip.elapsed += dt;
    const duration = stars
      ? 3.15
      : water
        ? 1.22
        : gate?.via === "cloud-stairs"
          ? 1.58
          : 0.67;
    const elapsed = trip.boarding?.(trip.elapsed) ?? trip.elapsed;
    const t = elapsed / duration;
    if (!trip.landed && t >= 1) {
      if (!arrive(to, at)) {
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
        ? MathUtils.smoothstep(t, stars ? 0.68 : 0.13, 1)
        : 1 - MathUtils.smoothstep(elapsed - duration, 0.06, 0.69);
    ui.fade(fade, water ? "#48b5ce" : stars ? "#fff2bc" : "#fff6e6");
    if (trip.landed && fade <= 0) {
      const hint =
        to.layer === "underwater"
          ? "空白鍵上浮　E 下潛　沿海溝游向深海夜市"
          : to.layer === "stars"
            ? "踏上光點，沿路走就會慢慢加速"
            : to.layer === "sky"
              ? "沿雲梯走向神殿，向下拖曳能俯瞰群島"
              : to.id === "lagoon"
                ? "走進水灣游泳，靠近貝殼按 F 潛水"
                : "";
      ui.fade(-1, "transparent");
      ui.note(trip.title ?? to.name, hint);
      trip = undefined;
      return tick(0);
    }
    // A visual displacement only. Never store a cinematic altitude as a jump.
    return t >= 1
      ? 0
      : MathUtils.smootherstep(t, 0, 1) *
          (stars
            ? 31
            : dive
              ? -3.6
              : gate?.from === "reef"
                ? 3
                : gate?.via === "cloud-stairs"
                  ? 6
                  : 0);
  }
  return {
    tick,
    interact,
    get soaring() {
      return trip?.gate?.via === "starlight" && !trip.landed;
    },
    get busy() {
      return !!trip;
    },
    go(i: number) {
      const d = destinations[i];
      if (d) start(d.region, d.at, undefined, d.name);
    },
  };
}
