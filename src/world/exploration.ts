import { MathUtils } from "three";
import { radius } from "./layout";

// Record one sample per metre in world space, independent of the illustration.
// Three friends share the same trail. A soft edge blends graphite into colour.
const side = 2 * radius + 1;
const reach = 9;
export class Exploration {
  private steps = new Set<number>();
  private coverage = new Uint8Array(side * side);
  get progress() {
    return [...this.steps];
  }
  get revision() {
    return this.steps.size;
  }
  restore(progress: unknown) {
    if (!Array.isArray(progress)) return;
    for (const key of progress)
      if (Number.isInteger(key) && key >= 0 && key < this.coverage.length)
        this.visit((key % side) - radius, Math.floor(key / side) - radius);
  }
  visit(x: number, z: number) {
    const col = Math.round(x) + radius,
      row = Math.round(z) + radius;
    if (!(col >= 0 && row >= 0 && col < side && row < side)) return;
    const key = row * side + col;
    if (this.steps.has(key)) return;
    this.steps.add(key);
    for (
      let j = Math.max(row - reach, 0);
      j <= Math.min(row + reach, side - 1);
      j++
    )
      for (
        let i = Math.max(col - reach, 0);
        i <= Math.min(col + reach, side - 1);
        i++
      ) {
        const strength =
          1 -
          MathUtils.smoothstep(Math.hypot(i - col, j - row), reach - 3, reach);
        const k = j * side + i;
        this.coverage[k] = Math.max(
          this.coverage[k],
          Math.round(strength * 255),
        );
      }
  }
  ink(x: number, z: number) {
    const u = MathUtils.clamp(radius + x, 0, side - 1.001),
      v = MathUtils.clamp(radius + z, 0, side - 1.001);
    const i = Math.floor(u),
      j = Math.floor(v);
    const blend = (k: number) =>
      MathUtils.lerp(this.coverage[k], this.coverage[k + 1], u - i);
    return MathUtils.lerp(
      blend(j * side + i),
      blend((j + 1) * side + i),
      v - j,
    );
  }
}
