import * as T from "three";
import type { Actor } from "../../../characters/controller";
import type { Orbit } from "../../../camera/orbit";
import type { GameClock } from "../../../environment/clock";
import { tableSetting } from "../../../animation/dining";
import { mealMotion, type Dish } from "../../../food/plates";
import { poseQuilt } from "../../../animation/sleep";
import { byBed, bedZ } from "../../buildings/bed";
import { chapter } from "../../chapter";
import { heightAt, inPalace } from "../../layout";
import { beds, banquet } from "./banquet";

export function royalVisit(
  scene: T.Scene,
  actors: Actor[],
  active: () => Actor,
  save: () => void,
  notify: (s: string) => void,
  clock: GameClock,
  orbit: Orbit,
) {
  let hall: ReturnType<typeof banquet> | undefined,
    exterior: T.Object3D | undefined;
  let dance = 0,
    night = 0,
    meal: T.Group | undefined;
  const dishes = new Map<Dish, ReturnType<typeof tableSetting>>();
  const inside = () =>
    active().layer === "surface" &&
    !active().onCloud &&
    inPalace(active().pos.x, active().pos.z);
  function bedIndex() {
    const { x, z } = active().pos;
    return beds.findIndex(
      (site) => byBed(site, x, z) && !actors.some((a) => a.bed === site),
    );
  }
  function hint() {
    const a = active(),
      { x, z } = a.pos;
    if (
      chapter.step < 13 ||
      a.layer !== "surface" ||
      a.airborne ||
      a.afloat ||
      a.onCloud ||
      a.combat.busy ||
      a.eating.kind ||
      dance ||
      meal
    )
      return "";
    if (!inside()) return Math.hypot(x - 75, z + 255) < 1.95 ? "進入王宮" : "";
    if (a.sleeping) return a.entry?.waking ? "" : "起床";
    if (x < 79.6 && Math.abs(z + 255) < 2.05) return "回到庭院";
    if (bedIndex() >= 0) return "留宿至清晨";
    if (x > 80 && x < 88.9) {
      if (Math.abs(z + 255) > 1.38 && Math.abs(z + 255) < 6.96)
        return "享用王室晚宴";
      if (Math.hypot(x - 84.4, z + 255) < 1.35) return "跳一支舞";
    }
    return "";
  }
  function move(a: Actor, x: number, z: number, yaw: number) {
    a.ground();
    a.sitting = false;
    a.velocity.setScalar(0);
    a.pos.set(x, heightAt(x, z), z);
    a.model.root.rotation.y = yaw;
  }
  function visit(enter: boolean) {
    const a = active(),
      origin = a.pos.clone(),
      x = enter ? 82 : 75;
    let i = 0;
    for (const friend of actors) {
      if (
        friend !== a &&
        (friend.layer !== "surface" ||
          friend.onCloud ||
          friend.sleeping ||
          friend.airborne ||
          friend.afloat ||
          (enter
            ? friend.pos.distanceTo(origin) > 15
            : !inPalace(friend.pos.x, friend.pos.z)))
      )
        continue;
      move(
        friend,
        enter && friend !== a ? 79 : x,
        -255 + (friend === a ? 0 : ++i === 1 ? -2.39 : 2.39),
        enter ? Math.PI / 2 : -Math.PI / 2,
      );
    }
    orbit.center.copy(a.pos);
    orbit.yaw = enter ? -Math.PI / 2 : Math.PI / 2;
    orbit.pitch = 0.095;
    orbit.zoom = 1;
    if (enter)
      notify("星冠大廳　兩側長桌可入席，金星是舞池，穿過拱門就是客房。");
    save();
  }
  function interact() {
    const action = hint();
    if (!action) return false;
    const a = active(),
      { x, z } = a.pos;
    if (!inside() || x < 79.6) {
      visit(!inside());
      return true;
    }
    const index = bedIndex();
    if (index >= 0) {
      a.sleepInBed(beds[index]);
      night = 0;
      return true;
    }
    if (Math.abs(z + 255) <= 1.38) {
      move(a, 84.4, -255, 0);
      dance = 4.8;
      return true;
    }
    const side = Math.sign(z + 255),
      yaw = side > 0 ? 0 : Math.PI;
    const dish: Dish = side > 0 ? "chicken" : "curry";
    const table = dishes.get(dish) ?? tableSetting(dish);
    dishes.set(dish, table);
    move(a, 84.4, -255 + side * 2.04, yaw);
    a.sitting = true;
    clock.restore(19 * 60, clock.pinned);
    meal = table.root;
    scene.add(meal);
    meal.position.set(84.4, 31.12, -255 + side * 3.09);
    meal.rotation.y = yaw;
    a.diningEnergy = 100;
    a.eating.start(mealMotion(dish), yaw, table);
    return true;
  }
  function tick(dt: number) {
    const here = inside(),
      a = active();
    if (here) hall ??= banquet(scene);
    if (!hall) return;
    exterior ??= scene.getObjectByName("royal-hall");
    if (exterior) exterior.visible = !here;
    hall.room.visible = here;
    if (!here) return;
    hall.covers.forEach((cover, i) =>
      poseQuilt(cover, actors.find((p) => p.bed === beds[i])?.entry),
    );
    if (a.bed?.kind === "guest" && !a.entry?.waking && (night += dt) > 5.7) {
      clock.restore(7 * 60, clock.pinned);
      a.vitals.restore();
      a.cycleRest();
      save();
      notify("晨鐘響了。窗外的王城剛醒來。");
    }
    dance = Math.max(0, dance - dt);
    if (meal && !a.eating.kind) {
      meal.removeFromParent();
      meal = undefined;
      a.diningEnergy = undefined;
      a.sitting = false;
      a.model.body.position.z = 0;
      save();
    }
  }
  function pose() {
    const a = active(),
      f = a.model;
    if (dance) {
      const beat = (4.8 - dance) * Math.PI * 2.5;
      f.root.rotation.y = beat / 3;
      f.body.rotation.z += Math.sin(beat) * 0.126;
      f.body.position.y += 0.147 * Math.sin(beat) ** 2;
      f.legs.forEach(
        (leg, i) => (leg.rotation.x += Math.sin(beat + i * Math.PI) * 0.41),
      );
      a.wave = 0.45;
    }
    if (meal) {
      f.body.position.y += 0.67 / f.root.scale.y;
      f.body.position.z = 1.05 / f.root.scale.z;
      a.shadow.visible = false;
      for (const c of a.contacts) c.visible = false;
      for (const leg of f.legs) {
        leg.rotation.x = -0.46;
        leg.position.z = 0.318;
      }
      a.eating.poseTable();
    }
  }
  function camera() {
    if (!inside()) return;
    const cam = orbit.camera,
      a = active(),
      p = a.pos.clone();
    p.y += a.pos.x < 89 ? 1.95 : 1.37;
    cam.zoom = meal ? 0.67 : a.bed ? 0.55 : 0.418;
    cam.updateProjectionMatrix();
    if (meal) {
      const sign = Math.sign(meal.position.z + 255);
      cam.position.set(86.95, 34.12, meal.position.z + sign * 1.86);
      cam.lookAt(84.4, 32.65, meal.position.z + sign * 0.37);
      return;
    }
    if (a.bed?.kind === "guest") {
      p.x = 93;
      p.z = a.bed.z + bedZ;
      p.y = 32.26;
    }
    const dir = new T.Vector3(
      Math.sin(orbit.yaw),
      Math.tan(T.MathUtils.clamp(orbit.pitch, -0.35, 1.05)),
      Math.cos(orbit.yaw),
    );
    let d = 5.6 / orbit.zoom;
    for (const axis of ["x", "y", "z"] as const) {
      const lo = { x: 77.12, y: 31.32, z: -264.33 },
        hi = { x: 95.1, y: a.bed ? 34.29 : 39.5, z: -245.67 };
      if (dir[axis])
        d = Math.min(
          d,
          ((dir[axis] > 0 ? hi : lo)[axis] - p[axis]) / dir[axis],
        );
    }
    if (dir.x) {
      const t = (90 - p.x) / dir.x;
      if (t > 0 && Math.abs(p.z + 255 + t * dir.z) > 1.8)
        d = Math.min(d, t - 0.43);
    }
    cam.position.copy(p).addScaledVector(dir, Math.max(0.27, d));
    if (d < 3.05) {
      p.y -= 0.78;
      cam.zoom = 0.34;
      cam.updateProjectionMatrix();
    }
    if (d < 3.05)
      cam.position.y = Math.max(cam.position.y, Math.min(34.15, p.y + 1.57));
    cam.lookAt(p);
  }
  return {
    interact,
    hint,
    tick,
    pose,
    camera,
    get busy() {
      return !!meal || dance > 0;
    },
  };
}
