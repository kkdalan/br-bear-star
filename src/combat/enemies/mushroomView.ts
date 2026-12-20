import * as T from "three";
import { heightAt } from "../../world/layout";
import { toadstool } from "../../characters/toadstool";
const S = T.MathUtils.smoothstep;
export type MushroomState =
  | "idle"
  | "emerge"
  | "retreat"
  | "windup"
  | "jump"
  | "rest"
  | "stun"
  | "down";

type Frame = {
  state: MushroomState;
  age: number;
  time: number;
  hp: number;
  heavy: boolean;
  leap: number;
  flash: number;
  awake: boolean;
  parried: boolean;
  frozen: boolean;
  reboundTime: number;
  landing: number;
  arc: number;
};
export function mushroomView(
  scene: T.Scene,
  camera: T.Camera,
  practice: boolean,
  full: number,
) {
  const art = toadstool(scene),
    { root, bounce, hat, boots, shadow, bar, meter, bits, fabric } = art;
  const normalTint = fabric.emissive.clone(),
    frostTint = new T.Color(0x9bd2dd);

  const p = root.position;
  function draw({
    state,
    age,
    time,
    hp,
    heavy,
    leap,
    flash,
    awake,
    parried,
    frozen,
    reboundTime,
    landing,
    arc,
  }: Frame) {
    root.visible = state !== "down" || age < 0.61;
    if (!root.visible) return;
    p.y = heightAt(p.x, p.z);
    const charge = state === "windup" ? S(age, 0, heavy ? 0.74 : 0.31) : 0;
    const stretch =
      state === "jump" && heavy ? 0.19 * (1 - S(age, 0.04, 0.21)) : 0;
    const flatten =
      -stretch +
      charge * (heavy ? 0.59 : 0.16) +
      (state === "rest" && !reboundTime
        ? 0.18 * (1 - S(age, 0.025, 0.21))
        : 0) +
      landing * (parried ? 0.23 : 0.13);
    const gone = state === "down" ? 1 - S(age, 0.085, 0.45) : 1;
    const hiding = practice
      ? 0
      : state === "idle"
        ? 1
        : state === "emerge"
          ? 1 - S(age, 0, 0.155)
          : state === "retreat"
            ? S(age, 0.45, 0.61)
            : 0;
    bounce.position.y = leap - (1.32 + 0.025 * Math.sin(time * 3)) * hiding;
    bounce.scale
      .set(1 + flatten * 0.46, 1 - flatten + 0.076 * leap, 1 + flatten * 0.46)
      .multiplyScalar(gone);
    if (state === "idle")
      root.rotation.y = (practice ? Math.PI : 0) + 0.28 * Math.sin(time * 3.1);
    bounce.rotation.z =
      state === "stun"
        ? 0.32 * Math.sin(24 * age) * Math.exp(-age * 6)
        : state === "down"
          ? age * 6
          : 0.105 * leap * Math.sin(time * 9);
    bounce.rotation.x =
      state === "jump"
        ? heavy
          ? 0.64
          : 0.32
        : reboundTime
          ? -(parried ? 0.57 : 0.28) * arc + 0.14 * landing
          : 0.21 * charge;
    hat.rotation.z =
      0.075 * Math.sin(7 * time) + charge * 0.07 * Math.sin(52 * time);
    hat.position.y = 1.12 + 0.044 * Math.sin(9 * time) - 0.054 * charge;

    boots.forEach(
      (b, i) => (b.position.z = 0.037 + (i ? 1 : -1) * 0.32 * leap),
    );
    fabric.emissive.copy(
      state === "stun" && frozen && !parried ? frostTint : normalTint,
    );
    fabric.emissiveIntensity =
      state === "stun" && frozen && !parried
        ? 0.72 + Math.exp(-15 * flash)
        : charge * (heavy ? 1.26 : 0.64) + 1.8 * Math.exp(-15 * flash);
    shadow.scale
      .set(0.65, 0.014, 0.51)
      .multiplyScalar(gone / (1 + 0.54 * leap));
    meter.visible = !practice && (awake || hp < full) && hp > 0;
    meter.position.y = 2.24 + leap;
    meter.quaternion.copy(root.quaternion).invert().multiply(camera.quaternion);
    bar.scale.x = hp / full;
    bar.position.x = -0.59 * (1 - bar.scale.x);
    bits.forEach((b, i) => {
      if (parried && state === "stun" && i < 3) {
        const angle = age * 5 + (i * Math.PI * 2) / 3;
        b.visible = true;
        b.scale.setScalar(1);
        b.position.set(
          0.49 * Math.cos(angle),
          2.06 + leap + 0.073 * Math.sin(2 * angle),
          0.49 * Math.sin(angle),
        );
        b.rotation.z = age * 7;
        return;
      }
      b.visible = flash < 0.43;
      if (!b.visible) return;
      const v = flash / 0.43,
        angle = i * 2.4,
        r = 0.32 + v * (hp ? 1 : 1.57);
      b.position.set(
        r * Math.cos(angle),
        leap + 0.9 + 3 * v * (1 - v) + (i % 4) * 0.13,
        r * Math.sin(angle),
      );
      b.scale.setScalar(1 - v);
      b.rotation.z = 12 * v;
    });
  }
  return { root, bounce, draw };
}
