import { Group, InstancedMesh } from "three";
import { biscuit, donut, taiyaki } from "./bakery";
import { chicken } from "./chicken";
import { cake, drink } from "./strawberry";

interface Portion {
  width: number; // Half-width between the paws.
  depth?: number; // Forward offset from the mouth, for angled straws.
  height: number; // Height from the centre to the top edge or straw tip.
}
interface Recipe {
  name: string;
  motion: "bite" | "sip";
  build: (food: Group) => Portion;
}

export const menu = {
  chicken: { name: "炸雞", motion: "bite", build: chicken },
  cake: { name: "草莓蛋糕", motion: "bite", build: cake },
  drink: { name: "草莓牛奶", motion: "sip", build: drink },
  donut: { name: "甜甜圈", motion: "bite", build: donut },
  taiyaki: { name: "鯛魚燒", motion: "bite", build: taiyaki },
  biscuit: { name: "掌印餅乾", motion: "bite", build: biscuit },
} as const satisfies Record<string, Recipe>;

export type SnackKind = keyof typeof menu;
export const choices = Object.keys(menu) as SnackKind[];
export interface SnackSpec {
  favorite: SnackKind;
  // Mouth centre in head-local coordinates (Y, Z).
  mouth: [number, number];
}

// The picker and the plush share geometry and materials, never transforms.
const prototypes = new Map<SnackKind, Portion & { food: Group }>();
export function makeFood(kind: SnackKind) {
  const recipe = menu[kind];
  let original = prototypes.get(kind);
  if (!original) {
    const food = new Group();
    food.name = kind;
    original = { food, ...recipe.build(food) };
    prototypes.set(kind, original);
  }
  const food = original.food.clone();
  return {
    ...original,
    food,
    motion: recipe.motion,
    bite: food.getObjectByName("bite"),
  };
}

// Instanced batches own their per-instance buffers even on a cloned model.
// Geometry and materials remain shared with the menu prototypes.
export function releaseFood(food: Group) {
  food.removeFromParent();
  food.traverse((node) => {
    if (node instanceof InstancedMesh) node.dispose();
  });
}
