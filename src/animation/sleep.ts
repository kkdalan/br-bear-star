import * as T from "three";
import type { Friend } from "../characters/friends";

export const breathSeconds = 3.4;
let mark: T.CanvasTexture | undefined;

function lettering() {
  if (mark) return mark;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const c = canvas.getContext("2d")!;
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.font = "bold 102px Arial, sans-serif";
  c.lineJoin = "round";
  c.lineWidth = 16;
  c.strokeStyle = "#321d52";
  c.strokeText("Z", 64, 69);
  c.fillStyle = "#ffea00";
  c.fillText("Z", 64, 69);
  mark = new T.CanvasTexture(canvas);
  mark.colorSpace = T.SRGBColorSpace;
  return mark;
}

// A single set of reusable letters follows the head in local coordinates.
export function sleepSigns(f: Friend) {
  const letters = Array.from({ length: 3 }, () => {
    const sprite = new T.Sprite(
      new T.SpriteMaterial({
        map: lettering(),
        transparent: true,
        depthWrite: false,
        toneMapped: false,
        fog: false,
      }),
    );
    sprite.name = "sleep-z";
    f.root.add(sprite);
    return sprite;
  });
  return (phase: number | undefined) => {
    letters.forEach((z, i) => {
      z.visible = phase !== undefined;
      if (phase === undefined) return;
      const u = (phase + 1 - i * 0.17) % 1;
      const fade =
        T.MathUtils.smoothstep(u, 0, 0.09) *
        (1 - T.MathUtils.smoothstep(u, 0.72, 1));
      z.position.copy(f.head.position).applyMatrix4(f.body.matrix);
      z.position.x += 0.64 + 0.48 * u + 0.08 * Math.sin(u * 6.28);
      z.position.y += 0.57 + 1.54 * u;
      z.scale.setScalar((0.26 + 0.22 * u) * (0.8 + 0.2 * fade));
      z.material.rotation = 0.18 * Math.sin(6.28 * u);
      z.material.opacity = fade;
    });
  };
}

// Keep the collision capsule in the aisle while the plush climbs onto the bed.
export const tuckedIn = 3.15;
export const upright = 1.38;

export function poseQuilt(cover: T.Mesh, entry?: BedEntry) {
  const weights = cover.morphTargetInfluences!;
  weights[0] = entry?.cover ?? 0;
  weights[1] = entry?.fold ?? 0;
  weights[2] = Math.sin(Math.PI * weights[0]);
}

export class BedEntry {
  waking = false;
  private pause = 0;
  wake() {
    if (this.waking) return;
    // Follow the same path back, including when interrupted before lying down.
    this.waking = true;
    if (this.elapsed > upright) this.pause = 0.42;
  }
  elapsed = 0;
  private yaw: number;
  private side: number;
  constructor(
    private x: number,
    private z: number,
    yaw: number,
  ) {
    this.yaw = Math.atan2(Math.sin(yaw), Math.cos(yaw));
    this.side = Math.atan2(x / 1.08, z / 1.59);
  }
  get settled() {
    return !this.waking && this.elapsed >= tuckedIn;
  }
  advance(seconds: number) {
    if (this.waking) {
      // Uncover, sit upright for a moment, then pivot and step down.
      const next = this.elapsed - seconds * 1.22;
      const held = Math.min(this.pause, Math.max(0, upright - next));
      this.pause -= held;
      this.elapsed = Math.max(0, next + held);
      return 0;
    }
    const step = Math.min(seconds, tuckedIn - this.elapsed);
    this.elapsed += step;
    return seconds - step;
  }
  get lean() {
    return T.MathUtils.clamp((this.elapsed - upright) / 1.32, 0, 1);
  }
  get cover() {
    return T.MathUtils.smoothstep(this.elapsed, 2.05, tuckedIn);
  }
  get fold() {
    return T.MathUtils.smoothstep(this.elapsed, 0.04, 0.63) * (1 - this.cover);
  }
  pose(f: Friend) {
    const t = this.elapsed,
      ease = (a: number, b: number) => T.MathUtils.smoothstep(t, a, b);
    const edge = ease(0.12, 0.91),
      slide = ease(0.84, upright);
    const angle =
      this.side +
      Math.atan2(
        Math.sin(this.yaw - this.side),
        Math.cos(this.yaw - this.side),
      ) *
        (1 - ease(0, 0.61));
    const yaw = angle * (1 - ease(0.88, upright));
    f.root.rotation.y = yaw;
    const dx =
      T.MathUtils.lerp(this.x, 0.78 * Math.sin(this.side), edge) * (1 - slide) -
      this.x;
    const dz =
      T.MathUtils.lerp(
        T.MathUtils.lerp(this.z, 1.08 * Math.cos(this.side), edge),
        0.045,
        slide,
      ) - this.z;
    const c = Math.cos(yaw),
      s = Math.sin(yaw);
    f.body.position.x = (dx * c - dz * s) / f.root.scale.x;
    f.body.position.z += (dx * s + dz * c) / f.root.scale.z;
    const rise =
      0.76 * ease(0.18, 0.74) +
      0.14 * Math.sin(edge * Math.PI) +
      0.09 * Math.sin(slide * Math.PI);
    f.body.position.y += rise / f.root.scale.y;
    f.body.rotation.x += 0.17 * Math.sin(Math.PI * edge);
    f.head.rotation.x +=
      (this.waking ? 0.3 : 0.19) * Math.sin(Math.PI * this.lean);
    if (this.waking)
      f.body.rotation.x += 0.105 * ease(0.9, 1.33) * (1 - ease(1.4, 1.93));
    for (const arm of f.arms)
      arm.rotation.x -=
        0.52 * Math.sin(Math.PI * slide) +
        0.58 * Math.sin(Math.PI * this.cover);
  }
}
