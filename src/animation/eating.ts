import { MathUtils, Quaternion, Vector3 } from "three";
import { ball, group, material } from "../core/shapes";
import type { Friend } from "../characters/friends";
import { makeFood, releaseFood, type SnackKind } from "../food/menu";
import { makeSnackProps } from "./snackProps";

const down = new Vector3(0, -1, 0);
const { smoothstep, lerp } = MathUtils;
const biteTime = 1.06;
const chewStart = biteTime + 0.25;
const chewPeriod = 0.68;
const chewCount = 3;
const chewEnd = chewStart + chewPeriod * chewCount;

// Emit at the same contacts that remove the bite, close the jaw and lift the
// heart. The animation clock can be paused or interrupted between contacts.
export type MealCue = "bite" | "chew" | "sip" | "swallow" | "heart";
function mealCue(
  before: number,
  t: number,
  drink: boolean,
): MealCue | undefined {
  const crosses = (mark: number) => before < mark && t >= mark;
  if (drink) {
    for (let i = 0; i < 3; i++)
      if (crosses(biteTime + (i * 2 * Math.PI) / 15)) return "sip";
    if (crosses(2.32)) return "swallow";
    if (crosses(2.62)) return "heart";
  } else {
    if (crosses(biteTime)) return "bite";
    for (let i = 0; i < chewCount; i++)
      if (crosses(chewStart + (i + 0.73) * chewPeriod)) return "chew";
    if (crosses(chewEnd + 0.13)) return "heart";
  }
}

// Open wide once, then chew with a small, smooth jaw movement while the
// paws hold the remaining food at chest height. Each cycle ends closed.
function chewMotion(t: number) {
  const cycles = MathUtils.clamp((t - chewStart) / chewPeriod, 0, chewCount);
  return 0.5 * (1 - Math.cos(2 * Math.PI * cycles));
}

function accessories(f: Friend) {
  const [y, z] = f.spec.snack.mouth;
  const mouth = group(f.head, 0, y, z);
  mouth.name = "eating-mouth";
  ball(mouth, 0x681f28, 0, 0, 0, 0.08, 0.066, 0.018);
  ball(mouth, 0xff8b8e, 0, -0.031, 0.012, 0.047, 0.027, 0.009);
  return { mouth, ...makeSnackProps(f.body) };
}

// Apply after the shared pose so a seated plush keeps its leg and torso pose.
// The timeline advances in game time, so the map also pauses the meal.
export class Eating {
  private props?: ReturnType<typeof accessories>;
  private serving?: ReturnType<typeof makeFood>;
  private target = new Vector3();
  private direction = new Vector3();
  private rotation = new Quaternion();
  private elapsed = 0;
  kind?: SnackKind;
  cue?: MealCue;
  facing = 0;

  constructor(private f: Friend) {}

  start(kind: SnackKind, facing: number) {
    this.stop();
    this.facing = facing;
    this.props ??= accessories(this.f);
    this.serving = makeFood(kind);
    const { crumbs } = this.serving;
    this.props.crumbs.forEach((piece, i) => {
      piece.material = material(crumbs[i % 2]);
    });
    this.props.props.add(this.serving.food);
    this.props.props.visible = true;
    this.kind = kind;
    this.elapsed = 0;
    this.update(0);
  }

  stop() {
    this.cue = undefined;
    if (!this.kind || !this.props) return;
    if (this.serving) releaseFood(this.serving.food);
    this.serving = undefined;
    if (this.f.restingMouth) this.f.restingMouth.visible = true;
    this.props.props.visible = this.props.mouth.visible = false;
    for (let i = 0; i < 2; i++) {
      this.f.arms[i].scale.y = this.f.paws[i].scale.y = 1;
    }
    this.kind = undefined;
  }

  update(dt: number) {
    if (!this.kind || !this.serving || !this.props) return;
    const before = this.elapsed;
    const t = (this.elapsed += dt);
    const drink = this.serving.motion === "sip";
    this.cue = mealCue(before, t, drink);
    const satisfiedAt = drink ? 2.49 : chewEnd;
    const finish = satisfiedAt + 1.06;
    if (t >= finish) return this.stop();
    const f = this.f;
    const { food, width, height } = this.serving;
    const { mouth, heart, crumbs } = this.props;
    const range = (a: number, b: number) => smoothstep(t, a, b);
    const release = satisfiedAt + 0.07;
    const hold = range(0, 0.37) * (1 - range(release, release + 0.46));
    const up = drink
      ? range(0.56, 1.03) * (1 - range(2.29, 2.68))
      : range(0.58, 1.03) * (1 - range(1.16, 1.61));
    const after =
      range(satisfiedAt, satisfiedAt + 0.41) *
      (1 - range(finish - 0.4, finish));
    const chew = drink
      ? (1 - Math.cos((t - biteTime) * 15)) * 0.5 * up
      : chewMotion(t);
    const portion = drink ? 1 : 1 - 0.32 * range(biteTime, 1.34);
    const show = range(0.13, 0.38) * (1 - range(release, release + 0.3));
    const size = portion * show;
    const wedge = this.serving.bite;
    if (wedge) wedge.visible = t < biteTime;
    food.visible = size > 0.002;
    food.scale.setScalar(size);
    f.head.rotation.x +=
      hold * 0.095 + up * 0.105 + 0.048 * chew - 0.13 * after;
    f.head.rotation.y *= 1 - hold;
    f.head.rotation.z = f.head.rotation.z * (1 - 0.85 * hold) + 0.13 * after;
    f.head.position.y -= 0.024 * chew;
    f.head.updateMatrix();
    this.target.copy(mouth.position).applyMatrix4(f.head.matrix);

    // The rim of a pastry meets the muzzle. The cup stays upright and its
    // angled straw touches the mouth for both sips.
    const depth = this.serving.depth ?? 0.068;
    const contact = drink ? height : height * size * 0.73;
    food.position.set(
      up * this.target.x,
      lerp(0.77 + 0.044 * hold, this.target.y - contact, up),
      lerp(0.69, this.target.z + depth, up),
    );
    food.rotation.set(
      drink ? 0 : -0.14 * (1 - up),
      0,
      drink ? 0 : 0.045 * Math.sin(t * 5),
    );
    if (drink) {
      mouth.visible = up > 0.63 || chew > 0.04;
      mouth.scale.set(0.63, 0.47 + 0.57 * chew, 1);
    } else {
      const bite = range(0.79, biteTime) * (1 - range(biteTime, chewStart));
      const chewing =
        range(biteTime, chewStart) * (1 - range(chewEnd - 0.1, chewEnd));
      const opening = bite + chewing * (0.12 + 0.43 * chew);
      mouth.visible = opening > 0.01;
      mouth.scale.set(0.78 + 0.22 * bite, opening, 1);
    }
    if (f.restingMouth) f.restingMouth.visible = !mouth.visible;
    for (let i = 0; i < 2; i++) {
      const side = i * 2 - 1,
        arm = f.arms[i],
        paw = f.paws[i];
      arm.position.z = lerp(arm.position.z, 0.235 + up * 0.105, hold);
      this.direction
        .set(
          food.position.x + side * Math.max(0.18, width * size * 0.87 + 0.115),
          food.position.y - 0.049 - (1 - show) * 0.075,
          food.position.z - 0.026,
        )
        .sub(arm.position);
      // Keep the paws round while the sleeves reach forward.
      const reach = MathUtils.clamp(
        this.direction.length() / -paw.position.y,
        0.93,
        1.43,
      );
      arm.scale.y = lerp(1, reach, hold);
      paw.scale.y = 1 / arm.scale.y;
      this.rotation.setFromUnitVectors(down, this.direction.normalize());
      arm.quaternion.slerp(this.rotation, hold);
      if ((up > 0.92 && (!drink || chew > 0.34)) || after > 0.28) {
        f.eyes[i].visible = false;
        f.lids[i].visible = true;
      }
      f.ears[i].rotation.z += side * (0.058 * chew + 0.097 * after);
    }
    // Only the bite sheds crumbs.
    const age = t - biteTime;
    crumbs.forEach((crumb, i) => {
      crumb.visible = !drink && age >= 0 && age < 0.46;
      if (!crumb.visible) return;
      const side = i % 2 ? 1 : -1;
      crumb.position.set(
        side * (0.045 + (0.56 + i * 0.175) * age),
        this.target.y + (1.1 - 0.29 * i) * age - 4.905 * age * age,
        this.target.z + 0.13 + age * (0.32 + i * 0.093),
      );
      crumb.scale.setScalar(1 - smoothstep(age, 0.21, 0.46));
      crumb.rotation.x = age * 14 + i;
    });
    heart.visible = after > 0;
    heart.scale.setScalar(after);
    heart.position.set(
      0.85 + 0.067 * Math.sin(7 * t),
      2.29 + 0.59 * (t - satisfiedAt),
      0.62,
    );
    heart.rotation.z = 0.17 * Math.sin(t * 8);
  }
}
