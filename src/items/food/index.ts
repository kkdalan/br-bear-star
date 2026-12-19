import { atmosphere } from "../../food/finish";
import { Box3, Group, Vector3 } from "three";
import { choices, makeFood, releaseFood, menu } from "../../food/menu";
import type { BagItem } from "../types";

export const foodItems: readonly BagItem[] = choices.map((kind): BagItem => {
  const recipe = menu[kind];
  const { subtitle, description } = recipe;
  return {
    id: kind,
    supply: kind,
    category: "food",
    name: recipe.name,
    subtitle,
    description,
    icon: { snack: kind },
    preview() {
      const { food, height } = makeFood(kind);
      const box = new Box3().setFromObject(food),
        size = box.getSize(new Vector3());
      const unit = Math.min(2 / size.x, 2.16 / size.y, 2 / size.z);
      food.scale.setScalar(unit);
      food.position.copy(box.getCenter(new Vector3())).multiplyScalar(-unit);
      const effect = atmosphere(food, recipe.temperature, height);
      const plate = new Group();
      plate.add(food);
      plate.position.y = 1.22;
      plate.rotation.x = 0.16;
      return {
        root: plate,
        shadow: 0.4,
        yaw: -0.26,
        bob: 0.038,
        tick: effect.tick,
        dispose: () => {
          effect.dispose();
          releaseFood(food);
        },
      };
    },
    action({ owner, airborne, offerSnack }) {
      if (airborne) return { label: "落地後才能享用" };
      return {
        label: "給" + owner.name + (recipe.motion === "sip" ? "喝" : "吃"),
        inWorld: true,
        use: () => offerSnack(kind),
      };
    },
  };
});
