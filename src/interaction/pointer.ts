import * as T from "three";
import type { Actor } from "../characters/controller";

// A press starts on either a plush or the meadow. Only release commits a walk.
// Cancel a pending press when the gesture turns into an orbit or pinch.
export function scenePointer(
  canvas: HTMLCanvasElement,
  camera: T.Camera,
  actors: Actor[],
  surfaces: T.Mesh[],
  scenery: T.Object3D[],
  select: (index: number) => void,
  walkTo: (point: T.Vector3, cloud: boolean) => void,
) {
  const ray = new T.Raycaster(),
    start = new T.Vector2();
  const targets = actors.map((a) => {
    const meshes: T.Mesh[] = [];
    a.model.root.traverse((o) => {
      if (
        o instanceof T.Mesh &&
        o !== a.shadow &&
        !a.contacts.some((shadow) => shadow === o) &&
        !(o.parent instanceof T.Mesh)
      )
        meshes.push(o);
    });
    return meshes;
  });
  let id = -1,
    timer = 0;
  let ground: T.Vector3 | undefined;
  let cloud = false;
  let contact: { index: number; x: number } | undefined;
  function cancel() {
    window.clearTimeout(timer);
    if (contact) actors[contact.index].pose.stuffing.held = false;
    id = -1;
    contact = undefined;
    ground = undefined;
  }
  canvas.addEventListener("pointerdown", (e) => {
    cancel();
    if (!e.isPrimary || e.button !== 0) return;
    start.set(e.clientX, e.clientY);
    const bounds = canvas.getBoundingClientRect();
    ray.setFromCamera(
      new T.Vector2(
        (2 * (e.clientX - bounds.x)) / bounds.width - 1,
        1 - (2 * (e.clientY - bounds.y)) / bounds.height,
      ),
      camera,
    );
    const hit = ray.intersectObjects(
      targets.filter((_, i) => actors[i].model.root.visible).flat(),
      false,
    )[0];
    const meadow = ray.intersectObjects(surfaces, false)[0];
    if (!hit && !meadow) return;
    // The expanded mainland continues behind the horizon. Ignore hidden
    // tiles and distant hills already lost in the atmospheric haze.
    if (
      !hit &&
      meadow.object.name.startsWith("terrain-") &&
      (!meadow.object.visible || meadow.distance > 210)
    )
      return;
    const object = ray.intersectObjects(
      scenery.filter((t) => t.visible),
      true,
    )[0];
    if (object && object.distance < (hit ?? meadow).distance) return;
    if (hit && meadow && meadow.distance < hit.distance) return;
    id = e.pointerId;
    if (!hit) {
      ground = meadow.point;
      cloud = meadow.object.name === "cloud-bank-hit";
      return;
    }
    const index = targets.findIndex((t) => t.includes(hit.object as T.Mesh));
    contact = { index, x: actors[index].model.head.worldToLocal(hit.point).x };
    timer = window.setTimeout(() => {
      if (!contact) return;
      select(index);
      const stuffing = actors[index].pose.stuffing;
      stuffing.held = true;
      stuffing.press(contact.x);
    }, 320);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (
      id === e.pointerId &&
      Math.hypot(e.clientX - start.x, e.clientY - start.y) > 6
    )
      cancel();
  });
  canvas.addEventListener("pointerup", (e) => {
    if (id !== e.pointerId) return;
    if (ground) walkTo(ground, cloud);
    if (contact && !actors[contact.index].pose.stuffing.held)
      select(contact.index);
    cancel();
  });
  canvas.addEventListener("lostpointercapture", cancel);
  canvas.addEventListener("pointercancel", cancel);
  window.addEventListener("blur", cancel);
  return cancel;
}
