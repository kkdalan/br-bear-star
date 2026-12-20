import { worldScale } from "../config/settings";
import * as T from "three";
import { reefWaterline } from "../world/regions/reef/profile";
import { seaLevel } from "../world/regions/lagoon/basin";
import type { Friend } from "../characters/friends";

// The root tracks the swimming height. Stroke and bobbing stay local to the plush.
export class Swimming {
  private cycle = 0;
  get strokePhase() {
    return this.cycle;
  }
  private blend = 0;
  private holdTime = 0;
  get diving() {
    return this.holdTime > 0.35;
  }
  private readonly surfaceOffset: number;
  private target: number;
  // Above the seabed in the deep realm, relative to the waterline in a cove.
  altitude: number;
  private bubbles = new T.Group();
  constructor(private friend: Friend) {
    // Measure from the feet, allowing for the kitten's lower muzzle.
    this.surfaceOffset =
      -(friend.spec.id === "cat" ? 1.39 : 1.53) *
      friend.spec.scale *
      worldScale;
    this.altitude = this.target = this.surfaceOffset;
    // Surface spray and ripples come from the sea shader at the actual waves.
    friend.root.add(this.bubbles);
    this.bubbles.visible = false;
    const bead = new T.SphereGeometry(1, 10, 8);
    const frost = new T.MeshStandardMaterial({
      color: 0xb9faff,
      emissive: 0x000000,
      roughness: 0.14,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
    });
    for (let i = 0; i < 9; i++) this.bubbles.add(new T.Mesh(bead, frost));
    for (const o of this.bubbles.children) o.raycast = () => {};
  }
  reset(deep: boolean, level = 0.78) {
    this.holdTime = 0;
    const saved = Number.isFinite(level) ? level : 0.78;
    // Earlier surface saves contain the unused positive deep-water default.
    this.altitude = this.target = deep
      ? Math.max(saved, 0.3)
      : Math.min(saved, this.surfaceOffset);
    this.blend = 0;
    this.bubbles.visible = false;
  }
  fin(direction: 1 | -1, deep: boolean) {
    this.holdTime = 0;
    this.target += direction * (deep ? 1.4 : 0.22);
  }
  float(dt: number, direction: number, floor: number, deep: boolean) {
    const low = deep ? 0.3 : floor - seaLevel;
    const high = deep ? reefWaterline - floor : this.surfaceOffset;
    // In the shallows the bottom can be above the normal floating height.
    const minimum = Math.min(low, high);
    this.holdTime = direction ? this.holdTime + dt : 0;
    if (this.holdTime > 0.22) {
      // Once held, move at a steady rate and stop at the release height.
      const step = direction * dt * (deep ? 2.65 : 0.85);
      this.target = this.altitude = T.MathUtils.clamp(
        this.altitude + step,
        minimum,
        high,
      );
    } else {
      // The shelf lifts a swimmer near shore without losing their chosen depth.
      this.target = T.MathUtils.clamp(this.target, minimum, high);
      this.altitude = T.MathUtils.clamp(
        T.MathUtils.damp(this.altitude, this.target, deep ? 2.65 : 9, dt),
        minimum,
        high,
      );
    }
    this.altitude = Math.max(low, this.altitude);
    return (deep ? floor : seaLevel) + this.altitude;
  }
  pose(
    t: number,
    dt: number,
    speed: number,
    inWater: boolean,
    diving: boolean,
    wave: boolean,
  ) {
    const f = this.friend;
    // Let the walking gait take over as the shelf brings the feet down.
    const stroke = diving
      ? 1
      : T.MathUtils.smoothstep(-this.altitude, 0.4, -this.surfaceOffset);
    this.blend = inWater ? T.MathUtils.damp(this.blend, stroke, 10, dt) : 0;
    this.bubbles.visible = diving;
    if (this.blend < 0.001 && !inWater) return;
    const k = this.blend,
      drive = Math.min(1, speed / 3);
    this.cycle += dt * (2.6 + 2.3 * drive);
    const p = this.cycle;
    const lean = k * (0.11 + drive * (diving ? 0.77 : 0.34));
    f.body.rotation.x += lean;
    if (diving) {
      f.body.rotation.z += 0.12 * k * Math.cos(p);
      f.body.position.y += k * (0.076 * Math.sin(t * 2.7) + 0.18 * drive);
    } else {
      // Match the sea shader, then bob relative to the local waterline.
      // Keep this on the body so the camera and depth controls stay steady.
      const { x, z } = f.root.position;
      const swell =
        0.048 * Math.sin(0.84 * x + 0.39 * z - t * 1.27) +
        0.029 *
          Math.sin(-0.47 * x + 1.31 * z - t * 1.62 + 0.46 * Math.sin(0.6 * x)) +
        0.029 * Math.sin(0.29 * x + 0.44 * z + t * 0.94);
      // The paws catch the water first. The head rises just after the push.
      const phase = p - 0.42;
      const bob = (0.115 + 0.015 * Math.sin(t * 1.07)) * Math.sin(phase) - 0.05;
      f.body.position.y += k * (swell / f.root.scale.y + bob + 0.04 * drive);
      f.head.rotation.x -= k * (0.02 + 0.055 * Math.sin(phase));
      f.body.rotation.z += k * (0.065 * Math.cos(phase) + 0.045 * Math.cos(p));
    }
    f.head.rotation.x -= lean * 0.88;
    for (let i = 0; i < 2; i++) {
      const s = i * 2 - 1;
      if (i !== 0 || !wave) {
        f.arms[i].rotation.x = T.MathUtils.lerp(
          f.arms[i].rotation.x,
          diving ? -0.86 + 0.85 * Math.sin(p) : -1.61 + 0.97 * Math.sin(p),
          k,
        );
        f.arms[i].rotation.z = T.MathUtils.lerp(
          f.arms[i].rotation.z,
          s * (diving ? 1.09 + 0.53 * Math.cos(p) : 0.81 + 0.7 * Math.cos(p)),
          k,
        );
      }
      f.legs[i].rotation.x = T.MathUtils.lerp(
        f.legs[i].rotation.x,
        0.58 + s * 0.43 * Math.sin(2 * p),
        k,
      );
    }
    if (diving)
      this.bubbles.children.forEach((o, i) => {
        const u = (t * 0.43 + i / 9) % 1;
        o.position.set(
          0.57 + 0.23 * Math.sin(t * 3 + i * 15),
          1.5 + u * 2.76,
          0.68 - u * (1 + drive * 1.4),
        );
        o.scale.setScalar((0.032 + 0.024 * (i % 3)) * Math.sin(Math.PI * u));
      });
  }
}
