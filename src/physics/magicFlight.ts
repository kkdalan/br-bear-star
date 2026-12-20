import { MathUtils, Vector3 } from "three";
import { flightCost, type Vitals } from "../characters/vitals";
import { free, move } from "./move";
import { navigable } from "../world/archipelago/regions";

// A cubic ease-out reaches the surface at zero speed. Work backwards from
// current clearance so crossing a slope or the waterline never needs a timer.
const landingSpeed = 18;
const brakeHeight = 3.3;
const brakeDuration = (3 * brakeHeight) / landingSpeed;

function landingHeight(clearance: number, dt: number) {
  const above = Math.max(0, clearance - brakeHeight);
  const brakingTime = dt - above / landingSpeed;
  if (brakingTime <= 0) return clearance - landingSpeed * dt;
  const remaining = Math.cbrt(Math.min(1, clearance / brakeHeight));
  return (
    brakeHeight * Math.max(0, remaining - brakingTime / brakeDuration) ** 3
  );
}

// Magic holds a world altitude, rather than tracing every bump in the terrain.
export class MagicFlight {
  height = 0;
  age = 0;
  speed = 0;
  landing = false;
  private lifting = true;
  private impulse = 0;
  private safe: Vector3;
  private destination?: Vector3;
  constructor(start: Vector3) {
    this.safe = start.clone();
  }
  stopRising() {
    this.lifting = false;
    this.impulse = 0;
    this.speed = Math.min(0, this.speed);
  }
  nudge(direction: number) {
    if (!this.landing) this.impulse = direction * 0.18;
  }
  move(pos: Vector3, delta: Vector3, others: readonly Vector3[]) {
    if (this.landing) return;
    if (this.height < 6 && free(pos.x, pos.z, others)) {
      move(pos, delta, others);
      this.safe.copy(pos);
      return;
    }
    const x = pos.x + delta.x,
      z = pos.z + delta.z;
    if (navigable(x, z)) {
      pos.x = x;
      pos.z = z;
    }
    if (free(pos.x, pos.z, others)) this.safe.copy(pos);
  }
  // Over a roof or another plush, glide to nearby clear ground before descending.
  private findClear(pos: Vector3, others: readonly Vector3[]) {
    if (free(pos.x, pos.z, others)) return;
    for (let i = 1; i <= 1800; i++) {
      const d = 0.35 * Math.sqrt(i),
        a = i * 2.4;
      const x = pos.x + d * Math.cos(a),
        z = pos.z + d * Math.sin(a);
      if (free(x, z, others)) return new Vector3(x, 0, z);
    }
    return this.safe;
  }
  steerLanding(pos: Vector3, others: readonly Vector3[], dt: number) {
    if (!this.landing) return;
    this.destination ??= this.findClear(pos, others);
    if (!this.destination) return;
    const dx = this.destination.x - pos.x,
      dz = this.destination.z - pos.z;
    const fraction = Math.min(
      1,
      (6 * dt) / Math.max(0.001, Math.hypot(dx, dz)),
    );
    pos.x += dx * fraction;
    pos.z += dz * fraction;
    if (fraction === 1) this.destination = undefined;
  }
  step(
    dt: number,
    previousY: number,
    floor: number,
    axis: number,
    moving: boolean,
    clear: boolean,
    stats: Vitals,
  ) {
    this.age += dt;
    if (!axis && this.impulse !== 0) axis = Math.sign(this.impulse);
    this.impulse =
      Math.sign(this.impulse) * Math.max(0, Math.abs(this.impulse) - dt);
    if (axis || previousY >= floor + 2.6) this.lifting = false;
    if (!this.landing) {
      const cost =
        axis > 0
          ? flightCost.climb
          : axis < 0
            ? flightCost.descend
            : moving
              ? flightCost.move
              : flightCost.hover;
      stats.spendMana(Math.min(stats.mp, cost * dt));
      if (stats.mp < 1e-7) {
        stats.mp = 0;
        this.landing = true;
      }
    }
    const descending = this.landing || axis < 0;
    const clearance = previousY - floor;
    let height: number;
    if (this.landing) {
      // Ease into the drop from a hover or climb, then follow the braking curve.
      const speed = MathUtils.damp(this.speed, -landingSpeed, 24, dt);
      height = Math.max(clearance + speed * dt, landingHeight(clearance, dt));
      if (dt > 0) this.speed = (height - clearance) / dt;
    } else {
      let target = axis > 0 ? 5.5 : this.lifting ? 4.5 : 0;
      if (axis < 0)
        target = -Math.min(10, Math.sqrt(9 + 66 * Math.max(0, clearance)));
      this.speed = MathUtils.damp(this.speed, target, descending ? 13 : 9, dt);
      height = clearance + this.speed * dt;
    }
    if (clear && height <= 0 && descending) return true;
    if (!clear && axis < 0 && height < 7) this.landing = true;
    this.height = MathUtils.clamp(
      height,
      clear ? (descending ? 0 : 0.18) : 6.5,
      42,
    );
    return false;
  }
}
