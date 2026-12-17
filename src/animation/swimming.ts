import * as T from "three";
import type { Friend } from "../characters/friends";
import { seaLevel } from "../world/regions/lagoon/basin";

// All offsets here are local to the plush. The physics root stays at the
// waterline or the selected height above the reef, so clicks still work.
export class Swimming {
  private cycle = 0;
  get strokePhase() {
    return this.cycle;
  }
  private blend = 0;
  private target = 0.78;
  altitude = 0.78;
  private wake = new T.Group();
  private bubbles = new T.Group();
  constructor(private friend: Friend) {
    friend.root.add(this.wake, this.bubbles);
    this.wake.visible = this.bubbles.visible = false;
    const halo = new T.RingGeometry(0.92, 1, 48);
    const bead = new T.SphereGeometry(1, 10, 8);
    const frost = new T.MeshStandardMaterial({
      color: 0xb9faff,
      emissive: 0x72e4ff,
      emissiveIntensity: 0.25,
      roughness: 0.14,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
    });
    for (let i = 0; i < 3; i++) {
      const ring = new T.Mesh(
        halo,
        new T.MeshBasicMaterial({
          color: 0xc5ffff,
          transparent: true,
          depthWrite: false,
          side: T.DoubleSide,
        }),
      );
      ring.rotation.x = -Math.PI / 2;
      this.wake.add(ring);
    }
    for (let i = 0; i < 9; i++) this.bubbles.add(new T.Mesh(bead, frost));
    for (const fx of [this.wake, this.bubbles])
      for (const o of fx.children) o.raycast = () => {};
  }
  reset(level = 0.78) {
    this.altitude = this.target =
      typeof level === "number" && Number.isFinite(level)
        ? T.MathUtils.clamp(level, 0.3, 6)
        : 0.78;
    this.blend = 0;
    this.wake.visible = this.bubbles.visible = false;
  }
  fin(direction: 1 | -1) {
    this.target = T.MathUtils.clamp(this.target + direction * 1.4, 0.3, 6);
  }
  float(dt: number) {
    return (this.altitude = T.MathUtils.damp(
      this.altitude,
      this.target,
      2.65,
      dt,
    ));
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
    this.blend = T.MathUtils.damp(this.blend, +inWater, 8, dt);
    this.wake.visible = inWater && !diving;
    this.bubbles.visible = diving;
    if (this.blend < 0.001 && !inWater) return;
    const k = this.blend,
      drive = Math.min(1, speed / 3);
    this.cycle += dt * (2.6 + 2.3 * drive);
    const p = this.cycle;
    const lean = k * (0.11 + drive * (diving ? 0.77 : 0.34));
    f.body.rotation.x += lean;
    f.body.rotation.z += 0.12 * k * Math.cos(p);
    f.body.position.y += k * (0.076 * Math.sin(t * 2.7) + 0.18 * drive);
    f.head.rotation.x -= lean * 0.88;
    for (let i = 0; i < 2; i++) {
      const s = i * 2 - 1;
      if (i !== 0 || !wave) {
        f.arms[i].rotation.x = T.MathUtils.lerp(
          f.arms[i].rotation.x,
          -0.86 + 0.85 * Math.sin(p),
          k,
        );
        f.arms[i].rotation.z = T.MathUtils.lerp(
          f.arms[i].rotation.z,
          s * (1.09 + 0.53 * Math.cos(p)),
          k,
        );
      }
      f.legs[i].rotation.x = T.MathUtils.lerp(
        f.legs[i].rotation.x,
        0.58 + s * 0.43 * Math.sin(2 * p),
        k,
      );
    }
    if (this.wake.visible) {
      this.wake.position.y =
        (seaLevel - f.root.position.y + 0.028) / f.root.scale.y;
      this.wake.children.forEach((o, i) => {
        const u = (t * 0.72 + i / 3) % 1;
        o.position.z = -u * drive * 1.43;
        o.scale.set(0.64 + u, 0.54 + u * 0.76, 1);
        (o as T.Mesh<T.RingGeometry, T.MeshBasicMaterial>).material.opacity =
          0.52 * (1 - u);
      });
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
