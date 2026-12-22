import * as T from "three";
import type { Actor } from "../../../characters/controller";
import type { Orbit } from "../../../camera/orbit";
import type { GameClock } from "../../../environment/clock";
import { buffet } from "./service";
import {
  firstStep,
  tableX,
  hallWall,
  beds,
  rooms,
  roomAt,
  upperY,
} from "./upperFloor";
import { galleryView } from "./gallery";
import { poseQuilt } from "../../../animation/sleep";
import { byBed, bedX, bedZ } from "../../buildings/bed";
import { chapter } from "../../chapter";
import { heightAt, inPalace } from "../../layout";
import { banquet } from "./banquet";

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
  const service = buffet(scene, orbit, notify);
  let night = 0;
  const inside = () =>
    active().layer === "surface" &&
    !active().onCloud &&
    (active().upstairs || inPalace(active().pos.x, active().pos.z));
  function bedIndex() {
    const { x, z } = active().pos;
    if (!active().upstairs) return -1;
    const i = roomAt(x, z + 255);
    return i >= 0 &&
      byBed(beds[i], x, z) &&
      !actors.some((a) => a.bed === beds[i])
      ? i
      : -1;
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
      service.meal
    )
      return "";
    if (!inside()) return Math.hypot(x - 75, z + 255) < 1.95 ? "進入王宮" : "";
    if (a.sleeping) return a.entry?.waking ? "" : "起床";
    if (x < 79.2 && Math.abs(z + 255) < 1.65) return "回到庭院";
    if (bedIndex() >= 0) return "留宿至清晨";
    return a.upstairs ? "" : service.hint(a);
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
            : !friend.upstairs && !inPalace(friend.pos.x, friend.pos.z)))
      )
        continue;
      move(
        friend,
        enter && friend !== a ? 80.6 : x,
        -255 + (friend === a ? 0 : ++i === 1 ? -1.91 : 1.91),
        enter ? Math.PI / 2 : -Math.PI / 2,
      );
    }
    orbit.center.copy(a.pos);
    orbit.yaw = enter ? -Math.PI / 2 : Math.PI / 2;
    orbit.pitch = 0.095;
    orbit.zoom = 1;
    if (enter)
      notify("星冠大廳　到兩旁長桌取餐，在桌中央入席。沿紅毯上樓可留宿。");
    save();
  }
  function interact() {
    const action = hint();
    if (!action) return false;
    const a = active(),
      { x, z } = a.pos;
    if (!inside() || action === "回到庭院") {
      visit(!inside());
      return true;
    }
    const index = bedIndex();
    if (index >= 0) {
      a.sleepInBed(beds[index]);
      night = 0;
      return true;
    }
    if (service.take(a)) return true;
    if (!service.hasFood(a)) {
      notify("走到想吃的菜前，按 F 鍵或 △ 取餐。");
      return true;
    }
    const side = Math.sign(z + 255),
      yaw = side > 0 ? 0 : Math.PI;
    move(a, tableX, -255 + side * 2.04, yaw);
    a.sitting = true;
    clock.restore(19 * 60, clock.pinned);
    service.seat(a, side);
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
    if (service.update(a, here, dt)) save();
    if (!here) return;
    hall.tick(dt, a.pos);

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
  }
  function pose() {
    const a = active(),
      f = a.model;
    if (service.meal) {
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
    if (service.meal) return service.meal.camera();
    if (a.bed?.kind === "guest") {
      const bed = a.bed;
      p.set(bed.x + bedX, upperY + 1.07, bed.z + bedZ);
      const i = beds.indexOf(bed);
      const { nx, nz } = rooms[i];
      cam.position.set(
        p.x - 1.65 * nz - 2.15 * nx,
        p.y + 1.88,
        p.z + (nx ? -1.37 * nx : 2.43),
      );
      cam.zoom = 0.414;
      cam.updateProjectionMatrix();
      cam.lookAt(p);
      return;
    }
    if (a.upstairs) return galleryView(orbit, p);
    p.y += 1.59;
    cam.zoom = 0.418;
    cam.updateProjectionMatrix();
    const dir = new T.Vector3(
      Math.sin(orbit.yaw),
      Math.tan(T.MathUtils.clamp(orbit.pitch, -0.35, 1.05)),
      Math.cos(orbit.yaw),
    );
    let d = 5.6 / orbit.zoom;
    const lo = {
      x: 77.12,
      y: 31.55,
      z: -264.33,
    };
    const hi = { x: 99.25, y: 39.5, z: -245.67 };
    for (const axis of ["x", "y", "z"] as const) {
      if (dir[axis])
        d = Math.min(
          d,
          ((dir[axis] > 0 ? hi : lo)[axis] - p[axis]) / dir[axis],
        );
    }
    if (dir.x) {
      const t = (hallWall - p.x) / dir.x;
      if (t > 0 && Math.abs(p.z + 255 + t * dir.z) > 1.8)
        d = Math.min(d, t - 0.43);
    }
    // The lens must stay between the stair walls, even when looking down
    // across the landing or backing around a corner from the banquet hall.
    if (dir.z && Math.abs(p.z + 255) < 1.76) {
      const t = (Math.sign(dir.z) * 1.76 - (p.z + 255)) / dir.z;
      if (p.x + t * dir.x > hallWall - 0.28) d = Math.min(d, t);
    }
    cam.position.copy(p).addScaledVector(dir, Math.max(0.27, d));
    if (d < 2.85) {
      p.y -= 0.54;
      cam.zoom = 0.305;
      cam.updateProjectionMatrix();
      cam.position.y = Math.max(cam.position.y, p.y + 1.97);
    }
    if (
      cam.position.x > firstStep - 0.15 &&
      Math.abs(cam.position.z + 255) < 1.88
    )
      cam.position.y = Math.max(
        cam.position.y,
        heightAt(cam.position.x, cam.position.z) + 0.62,
      );
    cam.lookAt(p);
  }
  return {
    get diningPad() {
      return service.meal?.pad;
    },
    interact,
    hint,
    tick,
    pose,
    camera,
    get busy() {
      return !!service.meal;
    },
  };
}
