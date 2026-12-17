import { MathUtils, type Vector3 } from "three";
import { lanes, starWidth } from "../world/regions/stars/chart";

// The light moves the floor under the paws. Walking cadence and control
// stay independent of the extra distance, including on return journeys.
export class StarCurrent {
  private lane?: (typeof lanes)[number];
  private direction = 0;
  private elapsed = 0;
  speed = 0;
  reset() {
    this.lane = undefined;
    this.direction = 0;
    this.elapsed = 0;
    this.speed = 0;
  }
  carry(
    pos: Vector3,
    input: Vector3,
    step: Vector3,
    dt: number,
    waypoint?: Vector3,
  ) {
    const pace = input.length();
    if (pace > 0.1)
      for (const lane of lanes) {
        const { a, b, length, u, v } = lane;
        const x = pos.x - a.x,
          z = pos.z - a.z;
        const along = x * u + z * v,
          side = x * v - z * u;
        const direction = Math.sign(input.x * u + input.z * v);
        const alignment = Math.abs(input.x * u + input.z * v) / pace;
        if (
          Math.abs(side) > starWidth + 0.001 ||
          along < a.r ||
          along > length - b.r ||
          alignment < 0.67
        )
          continue;
        if (lane !== this.lane || direction !== this.direction) this.reset();
        this.lane = lane;
        this.direction = direction;
        this.elapsed += dt;
        const remaining = direction > 0 ? length - b.r - along : along - a.r;
        const next = waypoint
          ? Math.hypot(waypoint.x - pos.x, waypoint.z - pos.z)
          : Infinity;
        const boost =
          MathUtils.smoothstep(this.elapsed, 0.48, 3.45) *
          MathUtils.smoothstep(remaining, 0, 12) *
          MathUtils.smoothstep(next, 0.95, 6);
        this.speed = boost * 14 * alignment;
        const distance = this.speed * dt;
        // Follow a manually steered stream gently. Respect click-to-walk
        // waypoints exactly so the path planner's detours remain valid.
        if (waypoint) step.addScaledVector(input, distance / pace);
        else {
          const pull =
            MathUtils.clamp(side, -1, 1) * Math.min(1, distance * 0.35);
          step.x += u * direction * distance - v * pull;
          step.z += v * direction * distance + u * pull;
        }
        return;
      }
    this.reset();
  }
}
