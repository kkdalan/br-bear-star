import * as T from "three";
import { group, ball, box, line } from "../core/shapes";
import { cutlery, type TableSetting } from "./dining";
import type { MealCue } from "./eating";
import { isGlass, type Course } from "../food/feast";
import { atmosphere } from "../food/finish";

const { smoothstep, clamp, lerp } = T.MathUtils;
const steel = new T.MeshStandardMaterial({
  color: 0xf6f4e8,
  metalness: 0.42,
  roughness: 0.23,
});
function knife(p: T.Group) {
  const tool = group(p);
  const blade = group(tool);
  blade.rotation.y = 0.62;
  box(blade, steel, 0, 0.035, 0, 0.266, 0.079, 0.016, 0.008);
  line(
    blade,
    steel,
    0.021,
    [0.123, 0.041, 0],
    [0.28, 0.071, 0],
    [0.5, 0.09, 0],
  );
  ball(blade, 0x21584a, 0.414, 0.082, 0, 0.125, 0.037, 0.027);
  return tool;
}
export function silverware() {
  const root = new T.Group();
  const fork = cutlery(root, false),
    blade = knife(root),
    spoon = cutlery(root, true);
  const sticks = group(root);
  for (const s of [-1, 1])
    line(
      sticks,
      0x602718,
      0.011,
      [0, 0.012, 0.009 * s],
      [-0.36, 0.078, -0.28 + 0.043 * s],
      [-0.53, 0.117, -0.42 + 0.061 * s],
    );
  return { root, fork, blade, spoon, sticks };
}

export function animateCourse(
  kind: Course,
  plate: T.Group,
  tools: ReturnType<typeof silverware>,
): TableSetting & { dispose(): void } {
  const root = new T.Group(),
    { fork, blade, spoon, sticks } = tools;
  root.add(tools.root);
  tools.root.position.setScalar(0);
  const glass = plate.getObjectByName("goblet");
  const juice = plate.getObjectByName("nectar");
  const slices = plate.children.filter((o) => o.name === "plated-bite");
  // Rice and its sauce come off the plate together.
  const bites =
    kind === "curry"
      ? [slices.slice(0, 2), slices.slice(2, 4), slices.slice(4)]
      : slices.map((o) => [o]);
  const cut = kind === "steak" || kind === "salmon" || kind === "chicken";
  const scoop = kind === "curry" || kind === "pot";
  const pinch = kind === "sashimi" || kind === "shrimp" || kind === "crab";
  const tool = glass ?? (scoop ? spoon : pinch ? sticks : fork);
  for (const o of tools.root.children)
    o.visible = o === tool || (o === blade && cut);
  const hot = kind === "pot" ? atmosphere(plate, "hot", 0.42) : undefined;
  const marks = glass
    ? [1.36, 2.49, 3.72]
    : bites.map((_, i) => (cut ? 2.37 : 1.75) + i * (cut ? 2.96 : 2.42));
  const last = marks[marks.length - 1],
    satisfiedAt = last + 1.18;
  function frame(before: number, t: number) {
    let index = 0;
    while (
      index + 1 < marks.length &&
      t >= marks[index + 1] - (glass ? 0.54 : cut ? 1.85 : 1.25)
    )
      index++;
    const at = marks[index],
      age = t - at;
    const crosses = (v: number) => before < v && t >= v;
    let cue: MealCue | undefined;
    if (crosses(at)) cue = glass ? "sip" : "bite";
    else if (!glass && crosses(at + 0.43)) cue = "chew";
    else if (glass && crosses(last + 0.42)) cue = "swallow";
    else if (crosses(satisfiedAt + 0.13)) cue = "heart";
    const up = glass
      ? smoothstep(t, 0.39, 1.32) *
        (1 - smoothstep(t, last + 0.27, last + 1.04))
      : smoothstep(age, -0.83, -0.028) * (1 - smoothstep(age, 0.11, 0.83));
    const chew =
      Math.sin((glass ? 1 : 2) * Math.PI * smoothstep(age, 0.09, 0.94)) ** 2;
    return { at, index, age, cue, satisfiedAt, up, chew };
  }
  const target = new T.Vector3(),
    grip = new T.Vector3(),
    base = new T.Vector3();
  const down = new T.Vector3(0, -1, 0),
    rotation = new T.Quaternion();
  const morsel = group(root);
  const color = {
    steak: 0x9d4330,
    salmon: 0xff833b,
    chicken: 0xd68134,
    crab: 0xffb799,
    shrimp: 0xff6536,
    curry: 0xed9b2e,
    pot: 0xa1b748,
    cake: 0xffbc94,
    sashimi: 0xf85340,
  };
  ball(
    morsel,
    isGlass(kind) ? 0xffffff : color[kind],
    0,
    0,
    0,
    0.087,
    0.058,
    0.058,
  );
  if (
    kind === "cake" ||
    kind === "curry" ||
    kind === "sashimi" ||
    kind === "shrimp"
  )
    ball(morsel, 0xfff0d1, 0, 0.037, 0, 0.077, 0.029, 0.049);
  const baseHeight =
    kind === "pot"
      ? 0.36
      : kind === "cake"
        ? 0.275
        : kind === "chicken"
          ? 0.217
          : 0.154;
  function dispose() {
    hot?.dispose();
  }
  return {
    root,
    frame,
    dispose,
    pose(f, mouth, t) {
      const { up, age, index } = frame(t, t);
      const hold =
        smoothstep(t, 0, 0.51) *
        (1 - smoothstep(t, satisfiedAt - 0.16, satisfiedAt + 0.24));
      root.worldToLocal(mouth.getWorldPosition(target));
      const dip = smoothstep(age, -1.21, -0.86);
      const x = (index - (marks.length - 1) / 2) * 0.128;
      base.set(x, baseHeight + (1 - dip) * 0.101, 0.02);
      if (glass && juice) {
        base.set(0, 0.048, 0);
        target.y -= 0.53;
        target.z += 0.1;
        target.y = Math.max(0.052, target.y);
        juice.scale.y =
          1 - (0.965 * (index + smoothstep(age, -0.06, 0.39))) / marks.length;
      } else {
        target.z += 0.07;
        target.y -= 0.049;
        if (scoop) base.z += 0.143 * (1 - dip);
        if (pinch) sticks.rotation.y = 0.25 * (1 - dip);
        if (!pinch) tool.rotation.x = -0.19 * (1 - dip) + 0.18 * up;
      }
      tool.position.lerpVectors(base, target, up);
      tool.position.y += 0.137 * Math.sin(Math.PI * up);
      const saw =
        smoothstep(age, -1.77, -1.52) * (1 - smoothstep(age, -0.94, -0.77));
      blade.position.set(
        lerp(0.27, x + 0.078, saw),
        baseHeight + 0.091 - saw * (0.148 + 0.022 * Math.sin(25 * age)),
        0.039 + 0.117 * Math.sin(21 * age) * saw,
      );
      blade.rotation.z = 0.21 * (1 - saw);
      bites.forEach((parts, i) => {
        for (const o of parts) {
          o.visible = i > index || (index === i && age < -0.69);
          if (i === index)
            o.scale.setScalar(1 - 0.96 * smoothstep(age, -0.85, -0.69));
        }
      });
      morsel.visible = !glass && age >= -0.84 && age < 0.052;
      morsel.position.copy(tool.position);
      morsel.position.y += 0.03;
      morsel.scale.setScalar(
        smoothstep(age, -0.84, -0.69) * (1 - smoothstep(age, -0.035, 0.052)),
      );
      hot?.tick(t, 0.41, 1 - smoothstep(t, last - 1.36, last - 0.68));
      for (let i = 0; i < (glass || cut ? 2 : 1); i++) {
        const hand = i && !glass ? blade : tool,
          arm = f.arms[i],
          paw = f.paws[i];
        arm.position.z = lerp(arm.position.z, 0.24, hold);
        if (glass) grip.set(i ? 0.163 : -0.163, 0.24, -0.062);
        else grip.set(i ? 0.34 : -0.38, i ? 0.082 : 0.045, i ? -0.24 : -0.294);
        f.body.worldToLocal(hand.localToWorld(grip)).sub(arm.position);
        arm.scale.y = lerp(
          1,
          clamp(grip.length() / -paw.position.y, 0.8, 1.82),
          hold,
        );
        paw.scale.y = 1 / arm.scale.y;
        arm.quaternion.slerp(
          rotation.setFromUnitVectors(down, grip.normalize()),
          hold,
        );
      }
    },
  };
}
