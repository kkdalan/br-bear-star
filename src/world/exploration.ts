import { chamberDistance } from "./regions/reef/profile";
import { bounds } from "./geography/plan";
import { MathUtils } from "three";
import { radius as legacyRadius } from "./regions/honey-bay/plan";
import { surface, home, type Region } from "./regions";
import { landInset } from "./archipelago/regions";
import type { WorldLayer } from "./regions/world";

// One notebook per layer. The save still stores metre samples with the radius
// they were recorded at. A larger world only allocates ink near actual trails.
const reach = 9,
  tile = 32;
export class Exploration {
  readonly gridRadius: number;
  readonly pages = new Set<Region>();
  foundPalace = false;
  private steps = new Set<number>();
  private coverage = new Map<number, Uint8Array>();
  private tilesPerRow: number;

  constructor(private readonly layer: WorldLayer = surface) {
    this.gridRadius = Math.ceil(
      Math.max(
        layer === surface
          ? Math.max(...Object.values(bounds).map(Math.abs))
          : 1,
        ...layer.regions.map(
          (r) => Math.max(Math.abs(r.x), Math.abs(r.z)) + r.r,
        ),
      ),
    );
    this.tilesPerRow = Math.ceil((2 * this.gridRadius + 1) / tile);
    if (layer.regions.includes(home)) this.pages.add(home);
  }
  private tileAt(i: number, j: number) {
    return Math.floor(j / tile) * this.tilesPerRow + Math.floor(i / tile);
  }
  private pixel(i: number, j: number) {
    return (
      this.coverage.get(this.tileAt(i, j))?.[(j % tile) * tile + (i % tile)] ??
      0
    );
  }
  get progress() {
    return [...this.steps];
  }
  get revision() {
    return this.steps.size;
  }
  restore(progress: unknown, savedRadius: number = legacyRadius) {
    if (!Number.isSafeInteger(savedRadius) || savedRadius < 1) return;
    const oldSide = savedRadius * 2 + 1;
    if (!Array.isArray(progress)) return;
    for (const key of progress)
      if (Number.isInteger(key) && key >= 0 && key < oldSide * oldSide)
        this.visit(
          (key % oldSide) - savedRadius,
          Math.floor(key / oldSide) - savedRadius,
        );
  }
  visit(x: number, z: number) {
    const radius = this.gridRadius,
      side = 2 * radius + 1;
    const col = Math.round(x) + radius,
      row = Math.round(z) + radius;
    if (!(col >= 0 && row >= 0 && col < side && row < side)) return;
    const key = row * side + col;
    if (this.steps.has(key)) return;
    this.steps.add(key);
    if (
      this.layer.id === "underwater" &&
      chamberDistance(col - radius, row - radius) <= 42
    )
      this.foundPalace = true;
    const region = this.layer.regionAt(col - radius, row - radius, -landInset);
    if (region) this.pages.add(region);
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
        if (!strength) continue;
        const id = this.tileAt(i, j);
        let block = this.coverage.get(id);
        if (!block) {
          block = new Uint8Array(tile * tile);
          this.coverage.set(id, block);
        }
        const k = (j % tile) * tile + (i % tile);
        block[k] = Math.max(block[k], Math.round(strength * 255));
      }
  }
  ink(x: number, z: number) {
    const radius = this.gridRadius;
    if (Math.abs(x) > radius || Math.abs(z) > radius) return 0;
    const u = radius + x,
      v = radius + z;
    const i = Math.floor(u),
      j = Math.floor(v);
    const blend = (row: number) =>
      MathUtils.lerp(this.pixel(i, row), this.pixel(i + 1, row), u - i);
    return MathUtils.lerp(blend(j), blend(j + 1), v - j);
  }
}
