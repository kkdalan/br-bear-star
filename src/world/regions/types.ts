import type { Scene } from "three";
import type { GameClock } from "../../environment/clock";
import type { Bricks } from "../buildings/kit";

export type Point = [x: number, z: number];
export type Layer = "surface" | "underwater" | "sky" | "stars";
export interface Footprint {
  x: number;
  z: number;
  r: number;
}
export interface Structure extends Footprint {
  kind: string;
  build(bricks: Bricks): void;
  top?: number;
}
export interface SketchPen {
  stroke(points: Point[], color: string, width?: number, fill?: string): void;
  oval(
    x: number,
    y: number,
    w: number,
    h: number,
    color: string,
    fill: string,
  ): void;
  house(x: number, y: number, color: string): void;
  tree(x: number, y: number, size: number): void;
  ink: string;
  red: string;
  blue: string;
  pine: string;
  gold: string;
}

// Points and footprints are local to their region. World coordinates are only
// needed when looking up a region, rendering it or moving between regions.
export interface Region extends Footprint {
  id: string;
  name: string;
  layer: Layer;
  tracks: Point[][];
  // Some worlds are made of actual platforms with gaps, not a whole shore.
  platforms?: {
    islands: Footprint[];
    lanes: [a: number, b: number, bends?: Point[]][];
    halfWidth: number;
  };
  trailColors?: [edge: string, inside: string];
  biome?: "lava" | "snow" | "lagoon" | "ocean" | "cloud" | "cosmos";
  highlights?: { name: string; at: Point }[];

  autoJoin?: boolean;
  mounds?: [x: number, z: number, height: number, top: number, base: number][];
  elevation?: (x: number, z: number) => number;
  palette: [string, string, string];
  paving?: boolean;
  rail?: number;
  signColor?: string;
  signs?: { at: Point; yaw: number; label: string; color: string }[];
  // Strength of wide camera framing on approach, in region-local coordinates.
  vista?: (x: number, z: number, yaw: number) => number;
  forest: {
    trees: "fir" | "maple" | "orchard" | "broadleaf";
    count: number;
    seed: number;
    clearing?: number;
    exclude?: (x: number, z: number, distance: number) => boolean;
  };
  structures?: Structure[];
  blockers?: Footprint[];
  crags?: Point[];
  sunflowers?: boolean;
  decorate?: (
    scene: Scene,
    region: Region,
    heightAt: (x: number, z: number) => number,
  ) => void;
  notebook: {
    color: string;
    anchor: Point;
    reveal?: Point;
    paths?: Point[][];
    draw(pen: SketchPen): void;
  };
}

export type Passage = {
  from: string;
  entrance: Footprint;
  to: string;
  exit: Point;
} & (
  | { via: "starlight"; period?: never }
  | { via: "dive" | "cloud-stairs" | "return"; period?: GameClock["period"] }
);
