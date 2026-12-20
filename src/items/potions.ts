import * as T from "three";
import { audio } from "../audio/gameAudio";
import { ball, box, group, lathe, line, shape } from "../core/shapes";
import { maximum } from "../characters/vitals";
import { metal, timber } from "./materials";
import type { BagItem } from "./types";

function flask(key: "hp" | "mp" | "sp", large: boolean) {
  const hp = key === "hp",
    sp = key === "sp";
  const root = new T.Group();
  const glass = new T.MeshPhysicalMaterial({
    color: 0xfffeff,
    transparent: true,
    opacity: 0.23,
    roughness: 0.1,
    clearcoat: 1,
    depthWrite: false,
  });
  const liquid = new T.MeshPhysicalMaterial({
    color: hp ? 0xe33250 : sp ? 0x27b070 : 0x237de9,
    emissive: hp ? 0x520016 : sp ? 0x063b24 : 0x001754,
    roughness: 0.18,
    clearcoat: 1,
  });
  const gold = metal(0xf8b947),
    ivory = metal(0xfff1ca, 0.22);
  const ring = (r: number, w: number, y: number, m: T.Material) => {
    shape(vessel, new T.TorusGeometry(r, w, 12, 64), m, 0, y).rotation.x =
      Math.PI / 2;
  };
  // Rounded ruby, slim sapphire and broad emerald silhouettes.
  const vessel = group(root);
  vessel.scale.x = hp ? 1 : sp ? 0.91 : 0.78;
  lathe(vessel, glass, [
    [0, -1],
    [0.41, -1],
    [0.67, -0.88],
    [0.86, -0.54],
    [0.88, -0.18],
    [sp ? 0.882 : 0.76, 0.16],
    [sp ? 0.68 : hp ? 0.48 : 0.37, 0.37],
    [0.32, 0.5],
    [0.32, 0.79],
    [0.38, 0.83],
    [0.36, 0.91],
    [0.26, 0.91],
  ]);
  lathe(vessel, liquid, [
    [0, -0.94],
    [0.43, -0.94],
    [0.62, -0.84],
    [0.8, -0.53],
    [0.82, -0.2],
    [sp ? 0.806 : 0.735, 0.08],
    [0.67, 0.108],
    [0.53, 0.09],
    [0, 0.09],
  ]);
  ring(0.53, 0.047, -0.953, gold);
  ring(0.34, 0.054, 0.545, gold);
  ring(0.356, 0.038, 0.82, gold);
  ring(0.34, 0.045, 0.66, liquid);
  lathe(vessel, timber(0xb27748), [
    [0, 0.75],
    [0.27, 0.75],
    [0.275, 0.91],
    [0.32, 0.96],
    [0.306, 1.1],
    [0.25, 1.125],
    [0, 1.125],
  ]);
  const shine = new T.MeshBasicMaterial({
    color: 0xfffefa,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
  });
  line(
    vessel,
    shine,
    0.024,
    [-0.64, -0.04, 0.583],
    [-0.57, 0.112, 0.565],
    [-0.434, 0.237, sp ? 0.635 : 0.524],
  );
  ball(vessel, shine, -0.652, -0.125, 0.587, 0.031, 0.048, 0.021);
  ring(0.738, 0.013, 0.077, ivory);
  const badge = group(vessel, 0, -0.355, 0.823);
  ball(badge, gold, 0, 0, 0, 0.32, 0.32, 0.062);
  ball(badge, ivory, 0, 0, 0.036, 0.272, 0.272, 0.057);
  if (hp) {
    for (const angle of [0, Math.PI / 2])
      box(badge, liquid, 0, 0, 0.103, 0.115, 0.39, 0.048, 0.022).rotation.z =
        angle;
  } else if (sp) {
    for (const s of [-1, 1])
      ball(
        badge,
        liquid,
        0.069 * s,
        0.023 * s,
        0.103,
        0.064,
        0.148,
        0.026,
      ).rotation.z = -s * 0.672;
    line(
      badge,
      liquid,
      0.019,
      [0, -0.166, 0.109],
      [0, -0.043, 0.109],
      [0.063, 0.076, 0.109],
    );
  } else {
    const gem = shape(badge, new T.OctahedronGeometry(0.2), liquid, 0, 0, 0.12);
    gem.scale.set(0.74, 1.13, 0.38);
  }
  if (large) {
    ring(0.29, 0.047, 1.07, gold);
    shape(
      vessel,
      new T.OctahedronGeometry(0.158),
      liquid,
      0,
      1.143,
      0,
    ).scale.y = 0.817;
    for (const s of [-1, 1]) {
      line(
        vessel,
        gold,
        0.019,
        [0.264 * s, 0.511, 0.19],
        [0.558 * s, 0.187, sp ? 0.53 : 0.346],
        [0.469 * s, -0.174, 0.748],
        [0.29 * s, -0.323, 0.825],
      );
    }
    ring(0.8, 0.036, -0.67, gold);
  } else if (!sp) root.scale.setScalar(0.82);
  const bubbles = group(vessel);
  for (let i = 0; i < 6; i++) {
    const r = 0.018 + 0.009 * (i % 3);
    ball(
      bubbles,
      ivory,
      (i % 2 ? 1 : -1) * (0.37 + 0.043 * i),
      -0.48 + 0.094 * i,
      0.758 - i * 0.041,
      r,
    );
  }
  return { root, bubbles };
}

const recipes = [
  ["healthPotion", "hp", 30, "小型回復藥", "Small Health Potion"],
  ["largeHealthPotion", "hp", 80, "大型回復藥", "Large Health Potion"],
  ["manaPotion", "mp", 30, "小型魔力藥", "Small Mana Potion"],
  ["largeManaPotion", "mp", 80, "大型魔力藥", "Large Mana Potion"],
  ["energyPotion", "sp", 60, "體力藥", "Stamina Potion"],
] as const;
export const potions = recipes.map(
  ([id, key, amount, name, subtitle]): BagItem => {
    const label = { hp: "生命值", mp: "魔力", sp: "體力" }[key];
    let original: ReturnType<typeof flask> | undefined;
    const bottle = () => (original ??= flask(key, amount === 80));
    let model: ReturnType<typeof flask> | undefined;
    return {
      id,
      supply: id,
      restores: key,
      category: "tool",
      name,
      subtitle,
      description: "喝下一瓶，恢復 " + amount + " 點" + label + "。",
      icon: { model: () => bottle().root.clone() },
      preview() {
        const { root, bubbles } = (model ??= flask(key, amount === 80));
        root.position.y = 1.22;
        return {
          root,
          shadow: 0.64,
          bob: 0.026,
          tick(t) {
            bubbles.children.forEach((b, i) => {
              const phase = (i * 0.37 + t * 0.38) % 1;
              b.position.y = -0.52 + 0.56 * phase;
              b.scale.setScalar(
                (0.022 + 0.006 * (i % 3)) * Math.sin(Math.PI * phase),
              );
            });
          },
        };
      },
      action({ vitals, supplies }) {
        if (vitals[key] >= maximum) return { label: label + "已滿" };
        return {
          label: "使用",
          use() {
            if (vitals[key] >= maximum || !supplies.take(id)) return;
            vitals.replenish(key, amount);
            audio.potion();
          },
        };
      },
    };
  },
);
