import * as T from "three";
import { ball, box, group, shape, lathe } from "../core/shapes";
import { chicken, chickenWing } from "./chicken";

export const cakes = {
  strawberry: [0xffce90, 0xfff4e8, 0xe5424f],
  cocoa: [0x51251d, 0xa45941, 0x48211c],
  matcha: [0x789a3c, 0xfaffce, 0x843024],
  blueberry: [0x9c87bd, 0xf9edff, 0x43367f],
  mango: [0xffce5a, 0xfff6c3, 0xff900e],
};
export const drinks = {
  drink: 0xff931f,
  blackCoffee: 0x482012,
  latte: 0xba754a,
  pearls: 0xe4ac73,
  strawberryMilk: 0xffa1b5,
  icedTea: 0xc56919,
  cola: 0x391308,
};
export type Cake = keyof typeof cakes;
export type Drink = keyof typeof drinks;
export type Fried = "friedChicken" | "popcornChicken" | "fries";
export function isFried(id: string): id is Fried {
  return id === "friedChicken" || id === "popcornChicken" || id === "fries";
}
export function isDrink(id: string): id is Drink {
  return Object.hasOwn(drinks, id);
}
export function isCake(id: string): id is Cake {
  return Object.hasOwn(cakes, id);
}

// Cut the sponge into four independent quarters so the fork can lift each one.
export function layerCake(p: T.Group, kind: Cake) {
  const [sponge, cream, fruit] = cakes[kind];
  for (let i = 0; i < 4; i++) {
    const theta = (i * Math.PI) / 2 + Math.PI / 4;
    const bite = group(
      p,
      0.137 * Math.sin(theta),
      0.049,
      0.137 * Math.cos(theta),
    );
    bite.name = "plated-bite";
    bite.rotation.y = theta;
    const slice = group(bite, 0, 0, -0.134);
    for (let n = 0; n < 6; n++) {
      const h = n % 2 ? 0.032 : 0.052;
      shape(
        slice,
        new T.CylinderGeometry(
          0.258,
          0.258,
          h,
          20,
          1,
          false,
          -Math.PI / 4,
          Math.PI / 2,
        ),
        n % 2 ? cream : sponge,
        0,
        Math.floor(n / 2) * 0.084 + (n % 2 ? 0.068 : 0.026),
        0,
      );
    }
    lathe(bite, cream, [
      [0, 0],
      [0.069, 0],
      [0.076, 0.028],
      [0.052, 0.046],
      [0.047, 0.067],
      [0, 0.095],
    ]).position.set(0, 0.25, 0.017);
    if (kind === "mango" || kind === "cocoa") {
      for (const k of [-1, 1])
        box(
          bite,
          fruit,
          k * 0.04,
          0.337,
          0.03,
          0.072,
          0.076,
          kind === "mango" ? 0.078 : 0.032,
          0.008,
        ).rotation.z = k * 0.35;
    } else if (kind === "strawberry") {
      ball(bite, fruit, 0, 0.35, 0.02, 0.052, 0.072, 0.054);
      for (let j = 0; j < 5; j++)
        ball(
          bite,
          0x57883d,
          0.025 * Math.sin(1.26 * j),
          0.413,
          0.02 + 0.025 * Math.cos(1.26 * j),
          0.025,
          0.009,
          0.024,
        );
    } else {
      for (let j = 0; j < 3; j++)
        ball(
          bite,
          fruit,
          0.036 * Math.sin(j * 2.1),
          0.339,
          0.024 + 0.036 * Math.cos(j * 2.1),
          kind === "matcha" ? 0.028 : 0.037,
        );
      ball(bite, 0x63954a, 0, 0.375, 0, 0.025, 0.012, 0.056).rotation.z = 0.5;
    }
  }
}
export function friedPlate(p: T.Group, kind: Fried) {
  function portion(x: number, z: number, y = 0.05) {
    const bite = group(p, x, y, z);
    bite.name = "plated-bite";
    return bite;
  }
  if (kind === "friedChicken") {
    const leg = group(portion(0, -0.118), 0, 0.119);
    leg.name = "crispy-drumstick";
    leg.scale.setScalar(0.55);
    leg.rotation.z = -0.97;
    chicken(leg);
    const wing = group(portion(0, 0.116));
    wing.name = "crispy-wing";
    chickenWing(wing);
  } else if (kind === "popcornChicken") {
    const nugget = new T.Group();
    nugget.name = "crispy-popcorn";
    chicken(nugget, true);
    for (let i = 0; i < 6; i++) {
      const angle = i * Math.PI * 0.4,
        radius = i ? 0.162 : 0;
      const bite = portion(radius * Math.sin(angle), radius * Math.cos(angle));
      const piece = nugget.clone();
      piece.scale.setScalar(0.37 + 0.022 * Math.sin(i * 4));
      piece.position.y = 0.073;
      piece.rotation.set(0, angle, -0.92 + 0.28 * Math.cos(i));
      bite.add(piece);
    }
  } else {
    // Serve the top layer first so no fries are left floating.
    for (let i = 0; i < 6; i++) {
      const top = i < 2;
      const fries = portion(
        0,
        top ? (i - 0.5) * 0.128 : (i - 3.5) * 0.121,
        top ? 0.137 : 0.05,
      );
      for (let j = -1; j <= 1; j++) {
        const fry = box(
          fries,
          [0xffbf39, 0xffd567, 0xf4a62c][j + 1],
          0.033 * Math.cos(i + j),
          j ? 0.024 : 0.067,
          j * 0.034,
          0.343 + 0.064 * Math.sin(i * 4 + j),
          0.046,
          0.046,
          0.007,
        );
        fry.rotation.y = (top ? 0.45 : 0.09) * Math.cos(i * 3) + 0.1 * j;
        fry.rotation.z = 0.035 * j;
      }
    }
  }
}
