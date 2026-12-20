import { bitten } from "./bites";
import { Group, InstancedMesh, Sprite } from "three";
import { donut, taiyaki } from "./bakery";
import { chicken } from "./chicken";
import { drink } from "./strawberry";
import { matcha } from "./matcha";
import { onigiri } from "./onigiri";

interface Portion {
  width: number; // Half-width between the paws.
  depth?: number; // Forward offset from the mouth, for angled straws.
  height: number; // Height from the centre to the top edge or straw tip.
}
interface Recipe {
  temperature: "hot" | "cold" | "room";
  subtitle: string;
  description: string;
  name: string;
  motion: "bite" | "sip";
  build: (food: Group) => Portion;
  crumbs?: readonly [number, number];
}

export const menu = {
  chicken: {
    temperature: "hot",
    subtitle: "Fried Chicken",
    description: "外皮酥脆，咬一口還能聞到胡椒香。",
    name: "炸雞",
    motion: "bite",
    build: chicken,
  },
  onigiri: {
    temperature: "hot",
    subtitle: "Onigiri",
    description: "溫熱的三角飯糰裹著一片烤海苔，撒上幾粒黑芝麻。",
    name: "御飯糰",
    motion: "bite",
    build: onigiri,
    crumbs: [0xfffaf0, 0xfff0dc],
  },
  drink: {
    temperature: "cold",
    subtitle: "Strawberry Milk",
    description: "冰涼的草莓牛奶，散步後慢慢喝最舒服。",
    name: "草莓牛奶",
    motion: "sip",
    build: drink,
  },
  donut: {
    temperature: "room",
    subtitle: "Donut",
    description: "裹著巧克力糖霜，灑上彩色糖針。",
    name: "甜甜圈",
    motion: "bite",
    build: donut,
  },
  taiyaki: {
    temperature: "hot",
    subtitle: "Taiyaki",
    description: "魚尾烤得酥酥脆脆，肚子裡藏著甜餡。",
    name: "鯛魚燒",
    motion: "bite",
    build: taiyaki,
  },
  matcha: {
    temperature: "cold",
    subtitle: "Matcha Cake",
    description: "抹茶海綿蛋糕夾著鮮奶油，頂上點綴蜜紅豆和嫩茶葉。",
    name: "抹茶蛋糕",
    motion: "bite",
    build: matcha,
    crumbs: [0xa1bc59, 0x73903a],
  },
} as const satisfies Record<string, Recipe>;

export type SnackKind = keyof typeof menu;
export const choices = Object.keys(menu) as SnackKind[];
export type Favorite = SnackKind | "dessert" | "curry";
export function favoriteName(favorite: Favorite) {
  if (favorite === "dessert") return "甜點";
  if (favorite === "curry") return "咖喱飯";
  return menu[favorite].name;
}
export function favoriteSnack(kind: SnackKind, favorite: Favorite) {
  if (favorite === "dessert")
    return kind === "donut" || kind === "taiyaki" || kind === "matcha";
  return kind === favorite;
}
export interface SnackSpec {
  favorite: Favorite;
  // Mouth centre in head-local coordinates (Y, Z).
  mouth: [number, number];
}

// The picker and the plush share geometry and materials, never transforms.
const prototypes = new Map<SnackKind, Portion & { food: Group }>();
export function makeFood(kind: SnackKind) {
  const recipe: Recipe = menu[kind];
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
    crumbs: recipe.crumbs ?? [0xffd184, 0xde843a],
    takeBite(count: number) {
      if (kind === "drink") return;
      const remainder = bitten(original.food, kind, count);
      releaseInstances(food);
      food.remove(...food.children.filter((node) => !(node instanceof Sprite)));
      food.add(...remainder.children.slice());
      food.userData.bites = count;
    },
  };
}

// Instanced batches own their per-instance buffers even on a cloned model.
// Geometry and materials remain shared with the menu prototypes.
export function releaseFood(food: Group) {
  food.removeFromParent();
  releaseInstances(food);
}
function releaseInstances(food: Group) {
  food.traverse((node) => {
    if (node instanceof InstancedMesh) node.dispose();
  });
}
