import type { Actor } from "../characters/controller";
import type { Mixer } from "./mixer";
import { shopAt, surfaceAt, wading } from "./habitat";
import { vary } from "./synth";
import * as fx from "./foley";

function pose(a: Actor) {
  const { x, z } = a.pos;
  return {
    x,
    z,
    layer: a.layer,
    airborne: a.airborne,
    afloat: a.afloat,
    step: Math.floor(a.pose.phase / Math.PI + 0.5),
    stroke: Math.floor(a.swimming.strokePhase / Math.PI),
    height: a.swimming.altitude,
    held: a.pose.stuffing.held,
    seated: a.pose.sit > 0.55,
    wave: Math.ceil(Math.max(0, a.wave) / 0.43),
    shop: a.layer === "surface" ? shopAt(x, z) : undefined,
  };
}

// Read the actual post-collision movement, including automated walks. There is
// no repeating key timer: a blocked paw, an open map or a jump makes no steps.
export class Motion {
  private last?: ReturnType<typeof pose>;
  private owner?: Actor;
  private moving = false;
  private cooldown = 0;

  constructor(private mix: Mixer) {}
  update(actor: Actor, dt: number, impact: number, travelling: boolean) {
    const m = this.mix,
      current = pose(actor);
    const previous = this.last;
    this.last = current;
    const changed = this.owner !== actor;
    this.owner = actor;
    if (travelling || !previous || changed || previous.layer !== actor.layer) {
      this.moving = false;
      this.cooldown = 0;
      return;
    }
    const { x, z, step, stroke, airborne, afloat, seated } = current;
    const speed =
      Math.hypot(x - previous.x, z - previous.z) / Math.max(dt, 0.001);
    const moving = speed > 0.35 && speed < actor.abilities.run * 1.5;
    const pitch = 1 / actor.model.spec.scale;
    const rate = pitch * vary(0.92, 1.075);
    const wet = actor.layer === "surface" && !actor.onCloud && wading(x, z);
    const contact = (feet = fx.feet) =>
      actor.onCloud
        ? feet.cloud
        : wet
          ? fx.paddle
          : feet[surfaceAt(actor.layer, x, z)];
    this.cooldown = Math.max(0, this.cooldown - dt);
    if (afloat !== previous.afloat) {
      m.play(fx.splash, "effects", afloat ? 0.74 : 0.56, rate);
    } else if (afloat) {
      const rise =
        Math.abs(current.height - previous.height) / Math.max(dt, 0.001);
      if (actor.submerged && rise > 1 && this.cooldown <= 0) {
        m.play(
          fx.fin,
          "effects",
          0.82,
          current.height > previous.height ? 1.19 : 0.83,
        );
        this.cooldown = 0.56;
      } else if (
        moving &&
        (!this.moving || stroke !== previous.stroke) &&
        this.cooldown <= 0
      ) {
        m.play(
          actor.submerged ? fx.fin : fx.paddle,
          "effects",
          0.47 + speed * 0.078,
          rate,
          (stroke % 2 ? 1 : -1) * 0.19,
        );
        this.cooldown = 0.24;
      }
    } else if (airborne && !previous.airborne) {
      m.play(contact(fx.walkingFeet), "effects", 0.34, rate);
      m.play(fx.leap, "effects", 1, rate);
    } else if (impact > 0 || (previous.airborne && !airborne)) {
      // Magic brakes to zero at touchdown, so it has no jump impact.
      const level = impact > 0 ? Math.min(1.21, 0.52 + impact * 0.109) : 0.95;
      m.play(contact(), "effects", wet ? level : level * 0.44, rate);
      if (!wet) m.play(fx.touchdown, "effects", level * 0.84, rate);
      this.cooldown = 0.128;
    } else if (
      !airborne &&
      moving &&
      (!this.moving || step !== previous.step) &&
      this.cooldown <= 0
    ) {
      const running = speed > 4;
      const level = 0.47 + Math.min(speed, 6) * 0.069;
      const pan = step % 2 ? 0.135 : -0.135;
      const texture = wet ? (running ? 1 : 0.76) : 0.13;
      m.play(
        contact(running ? fx.feet : fx.walkingFeet),
        "effects",
        level * texture,
        rate * (running ? 1.085 : 1.045),
        pan,
      );
      if (!wet)
        m.play(
          fx.tiptoe,
          "effects",
          level * (running ? 0.74 : 0.92),
          pitch * (step % 2 ? 1.1 : 0.88),
          pan,
        );
      this.cooldown = 0.126;
    }
    this.moving = moving;
    if (current.shop !== previous.shop)
      m.play(fx.bell, "effects", 0.64, current.shop ? 1.29 : 0.98);
    if (seated !== previous.seated && !airborne && !afloat) {
      m.play(seated ? fx.settle : fx.cloth, "effects", 0.83, rate);
    }
    if (current.wave > 0 && current.wave !== previous.wave) {
      m.play(afloat ? fx.paddle : fx.cloth, "effects", 0.47, rate * 1.24, 0.17);
    }
    if (current.held && !previous.held) m.play(fx.pet, "effects", 0.91, rate);
    const { cue, kind } = actor.eating;
    if (!cue || !kind) return;
    switch (cue) {
      case "bite":
        if (kind !== "drink") m.play(fx.bites[kind], "effects", 0.91, rate);
        break;
      case "chew":
        m.play(fx.chew, "effects", kind === "matcha" ? 0.63 : 0.83, rate);
        break;
      case "sip":
        m.play(fx.sip, "effects", 0.8, rate);
        break;
      case "swallow":
        m.play(fx.gulp, "effects", 1, rate);
        break;
      case "heart":
        m.play(fx.sparkle, "effects", 0.56, pitch);
        break;
    }
  }
}
