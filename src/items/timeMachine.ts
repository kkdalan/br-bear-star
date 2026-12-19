import * as T from "three";
import { ball, box, group, shape, lathe } from "../core/shapes";
import { metal } from "./materials";
import type { BagItem } from "./types";

function machine() {
  const root = new T.Group(),
    gold = metal(0xffbd4c),
    enamel = metal(0x188784, 0.21);
  const light = new T.MeshBasicMaterial({ color: 0x8effee });
  const clock = group(root, 0, 0.06);
  const rim = new T.TorusGeometry(0.93, 0.11, 18, 80);
  shape(clock, rim, enamel);
  shape(clock, new T.TorusGeometry(0.835, 0.036, 10, 80), gold, 0, 0, 0.067);
  shape(clock, new T.TorusGeometry(1.021, 0.021, 10, 80), gold);
  shape(clock, new T.TorusGeometry(0.765, 0.012, 8, 80), light, 0, 0, 0.01);
  for (let i = 0; i < 12; i++) {
    const pivot = group(clock);
    pivot.rotation.z = (i * Math.PI) / 6;
    box(
      pivot,
      gold,
      0,
      0.923,
      0.111,
      i % 3 ? 0.034 : 0.073,
      i % 3 ? 0.078 : 0.12,
      0.032,
      0.014,
    );
  }
  for (const side of [-1, 1]) {
    ball(clock, enamel, side * 0.992, 0, 0, 0.135);
    ball(clock, gold, side * 0.992, 0, 0.095, 0.086);
    box(
      root,
      enamel,
      side * 0.58,
      -0.79,
      0,
      0.21,
      0.35,
      0.37,
      0.08,
    ).rotation.z = side * 0.46;
  }
  box(root, enamel, 0, -0.985, 0, 1.81, 0.254, 0.79, 0.105);
  box(root, gold, 0, -1.079, 0, 1.85, 0.081, 0.82, 0.039);
  for (let i = -2; i <= 2; i++)
    ball(
      root,
      i === 0 ? gold : light,
      i * 0.163,
      -0.966,
      0.396,
      i === 0 ? 0.058 : 0.027,
    );
  const rotor = group(clock);
  const glass = new T.MeshPhysicalMaterial({
    color: 0xbaffff,
    opacity: 0.33,
    transparent: true,
    depthWrite: false,
    roughness: 0.15,
    side: T.DoubleSide,
  });
  const sand = new T.MeshStandardMaterial({
    color: 0xffb12c,
    emissive: 0xe76d14,
    emissiveIntensity: 0.42,
  });
  for (const side of [-1, 1]) {
    const half = group(rotor);
    if (side < 0) half.rotation.z = Math.PI;
    shape(half, new T.CylinderGeometry(0.443, 0.443, 0.083, 48), gold, 0, 0.5);
    shape(
      half,
      new T.CylinderGeometry(0.393, 0.393, 0.038, 48),
      enamel,
      0,
      0.558,
    );
    lathe(half, glass, [
      [0.038, 0],
      [0.076, 0.082],
      [0.305, 0.283],
      [0.319, 0.42],
      [0.287, 0.47],
    ]);
    shape(
      half,
      new T.CylinderGeometry(0.024, 0.024, 0.925, 12),
      gold,
      0.382,
      0,
    );
    if (side === 1)
      lathe(half, sand, [
        [0.014, 0.003],
        [0.044, 0.077],
        [0.238, 0.25],
        [0.265, 0.32],
        [0, 0.32],
      ]);
    else
      lathe(half, sand, [
        [0, 0.205],
        [0.085, 0.238],
        [0.302, 0.404],
        [0.269, 0.462],
        [0, 0.462],
      ]);
  }
  shape(rotor, new T.CylinderGeometry(0.012, 0.012, 0.25, 10), sand, 0, -0.113);
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    shape(
      clock,
      new T.OctahedronGeometry(0.039),
      gold,
      0.695 * Math.sin(a),
      0.695 * Math.cos(a),
      0.03,
    );
  }
  return { root, rotor };
}
let display: ReturnType<typeof machine> | undefined;
export const timeMachine: BagItem = {
  id: "timeMachine",
  category: "tool",
  name: "時光機",
  subtitle: "Time Machine",
  description: "讓三位夥伴一起長大或回到幼年，各自保留兩個年齡的穿搭。",
  icon: { model: () => machine().root },
  preview() {
    const { root, rotor } = (display ??= machine());
    root.position.y = 1.28;
    return {
      root,
      shadow: 0.75,
      bob: 0.035,
      tick(t) {
        const cycle = t / 3;
        rotor.rotation.z =
          Math.PI *
          (Math.floor(cycle) + T.MathUtils.smoothstep(cycle % 1, 0.62, 1));
      },
    };
  },
  action({ wardrobe, switchAge }) {
    return {
      label: wardrobe.current.grown ? "回到幼年版" : "切換到長大版",
      use() {
        switchAge(!wardrobe.current.grown);
      },
    };
  },
};
