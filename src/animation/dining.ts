import {
  Group,
  MathUtils,
  MeshStandardMaterial,
  Quaternion,
  Vector3,
} from "three";
import { ball, group, line } from "../core/shapes";
import { mealMotion, platedDish, type Dish } from "../food/plates";
import { atmosphere } from "../food/finish";
import type { Friend } from "../characters/friends";
import type { MealCue } from "./eating";
import { chairOffset } from "../world/buildings/dimensions";

const silver = new MeshStandardMaterial({
  color: 0xe0e9f5,
  metalness: 0.42,
  roughness: 0.25,
});
const down = new Vector3(0, -1, 0),
  rotation = new Quaternion();
const { smoothstep, clamp, lerp } = MathUtils;

// Contacts, in seconds. Leave a longer breath halfway through the meal.
const contacts = {
  onigiri: [1.64, 3.94, 6.12, 9.03, 11.39, 13.87],
  chicken: [1.66, 4.05, 6.66, 9.59, 11.92, 14.54],
  donut: [1.49, 3.72, 6.48, 8.83],
  drink: [1.24, 2.44, 4.11, 5.44],
};
function rhythm(kind: ReturnType<typeof mealMotion>, portions: number) {
  const drink = kind === "drink",
    marks = drink ? contacts.drink : contacts[kind].slice(0, portions);
  const last = marks[marks.length - 1];
  const satisfiedAt = last + (drink ? 0.98 : 1.39);
  // A single clock drives the utensil, the jaw, the sounds and the SP award.
  function frame(before: number, t: number) {
    let index = 0;
    while (
      index + 1 < marks.length &&
      t >= marks[index + 1] - (drink ? 0.48 : 1.19)
    )
      index++;
    const at = marks[index],
      age = t - at,
      crosses = (mark: number) => before < mark && t >= mark;
    let cue: MealCue | undefined;
    if (crosses(at)) cue = drink ? "sip" : "bite";
    else if (!drink && crosses(at + 0.47)) cue = "chew";
    else if (drink && crosses(last + 0.38)) cue = "swallow";
    else if (crosses(satisfiedAt + 0.13)) cue = "heart";
    const up = drink
      ? smoothstep(t, 0.33, marks[0] - 0.035) *
        (1 - smoothstep(t, last + 0.31, last + 0.94))
      : smoothstep(age, -0.79, -0.033) * (1 - smoothstep(age, 0.108, 0.84));
    const chew = drink
      ? Math.sin(Math.PI * smoothstep(age, -0.1, 0.45)) ** 2
      : Math.sin(2 * Math.PI * smoothstep(age, 0.13, 0.963)) ** 2;
    return { index, age, at, up, chew, cue, satisfiedAt };
  }
  return { frame, marks, satisfiedAt, last };
}

export function cutlery(dish: Group, spoon: boolean) {
  const tool = group(dish);
  tool.name = spoon ? "spoon" : "fork";
  line(
    tool,
    silver,
    0.02,
    [-0.44, 0.047, -0.34],
    [-0.28, 0.031, -0.215],
    [-0.11, 0.005, -0.084],
    [0, 0, 0],
  );
  ball(tool, 0x21584a, -0.372, 0.041, -0.287, 0.127, 0.031, 0.035).rotation.y =
    -0.65;
  const head = group(tool);
  head.rotation.y = -0.65;
  if (spoon) ball(head, silver, 0.014, 0, 0, 0.122, 0.022, 0.088);
  else {
    ball(head, silver, -0.044, 0, 0, 0.054, 0.014, 0.071);
    for (const z of [-0.052, -0.017, 0.017, 0.052])
      ball(head, silver, 0.042, 0.009, z, 0.09, 0.009, 0.009);
  }
  return tool;
}

export function tableSetting(kind: Dish) {
  const root = new Group(),
    dish = platedDish(kind);
  root.name = "table-service";
  root.add(dish);
  dish.position.set(0, 1.133, chairOffset - 0.153);
  const bites = dish.children
    .filter((o) => o.name === "plated-bite")
    .map((food) => ({ food, home: food.position.clone() }));
  const { frame, marks, satisfiedAt, last } = rhythm(
    mealMotion(kind),
    bites.length,
  );
  const glass = dish.getObjectByName("juice-glass") as Group | undefined;
  const tool = glass ?? cutlery(dish, kind === "curry");
  const juice = glass?.getObjectByName("juice"),
    ice = glass?.getObjectByName("ice");
  const effect = atmosphere(
    glass ?? dish,
    glass ? "cold" : mealMotion(kind) === "donut" ? "room" : "hot",
    glass ? 0.39 : 0.2,
  );
  const pivot = new Vector3(),
    target = new Vector3(),
    base = new Vector3(),
    grip = new Vector3();
  function pose(f: Friend, mouth: Group, t: number) {
    const { index, age, up } = frame(t, t);
    const hold =
      smoothstep(t, 0, 0.45) *
      (1 - smoothstep(t, satisfiedAt - 0.13, satisfiedAt + 0.29));
    dish.worldToLocal(mouth.getWorldPosition(target));
    if (glass && juice && ice) {
      base.set(0, 0.048, 0);
      const strawHeight = 0.524 * glass.scale.y;
      const clearance = 0.134 + strawHeight;
      // The three muzzles sit at different heights. Lift the chin about
      // the neck so the straw reaches the mouth above the saucer.
      if (up > 0 && target.y < clearance) {
        dish.worldToLocal(f.head.getWorldPosition(pivot));
        const dy = target.y - pivot.y;
        const r = Math.hypot(dy, target.z - pivot.z);
        const angle = (h: number) => Math.asin(clamp(h / r, -1, 1));
        f.head.rotation.x -= up * (angle(clearance - pivot.y) - angle(dy));
        dish.worldToLocal(mouth.getWorldPosition(target));
      }
      target.y = Math.max(0.079, target.y - strawHeight);
      target.z += 0.104 * glass.scale.z;
      const drank = (index + smoothstep(age, -0.04, 0.42)) / marks.length;
      juice.scale.y = 1 - 0.96 * drank;
      juice.scale.x = juice.scale.z = 1 - 0.092 * drank;
      ice.position.y = -0.231 * drank;
    } else {
      const current = bites[index];
      const prior = bites[Math.max(0, index - 1)];
      base.lerpVectors(prior.home, current.home, smoothstep(age, -1.18, -0.81));
      base.y +=
        0.014 + 0.047 * Math.sin(Math.PI * smoothstep(age, -1.18, -0.83));
      target.y -= mealMotion(kind) === "donut" ? 0.091 : 0.06;
      target.z += 0.066;
    }
    tool.position.lerpVectors(base, target, up);
    tool.position.y += (glass ? 0.029 : 0.108) * Math.sin(up * Math.PI);
    if (!glass) {
      tool.rotation.x = 0.15 * Math.sin(up * Math.PI);
      tool.rotation.y =
        -(1 - up) * clamp(0.32 + base.z * 1.2 - base.x * 0.94, 0, 0.68);
    }
    bites.forEach(({ food, home }, i) => {
      food.visible = t < marks[i];
      food.position.copy(home);
      if (i === index && up > 0 && food.visible)
        food.position.copy(tool.position);
    });
    effect.tick(t, undefined, 1 - smoothstep(t, last - 0.64, last + 0.31));
    for (let i = 0; i < (glass ? 2 : 1); i++) {
      const arm = f.arms[i],
        paw = f.paws[i];
      arm.position.z = lerp(arm.position.z, glass ? 0.292 : 0.216, hold);
      if (glass) grip.set(i ? 0.239 : -0.239, 0.23, -0.11);
      else grip.set(-0.38, 0.041, -0.294);
      f.body.worldToLocal(tool.localToWorld(grip)).sub(arm.position);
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
  }
  return { root, frame, pose };
}
export type TableSetting = ReturnType<typeof tableSetting>;
