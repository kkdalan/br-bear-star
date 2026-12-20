import {
  Box3,
  MathUtils,
  Object3D,
  PerspectiveCamera,
  Ray,
  Vector3,
} from "three";
const sight = new Ray(),
  hit = new Vector3();
// The walls stay opaque. Keep each facade and roof in place even during door motion.
export function updateOcclusion(
  scenery: Object3D[],
  cam: PerspectiveCamera,
  center: Vector3,
  actor: Vector3,
  dt = 0,
) {
  let indoor = false;
  sight.origin.copy(center);
  sight.direction.subVectors(cam.position, center);
  const desired = sight.direction.length();
  sight.direction.normalize();
  let distance = desired;
  for (const object of scenery) {
    const { volumes, cutaway } = object.userData.occluder;
    if (!volumes) continue;
    if (cutaway) {
      const inside = cutaway(actor, dt);

      indoor ||= inside;
    }
    for (const box of volumes as Box3[]) {
      if (box.containsPoint(center)) continue;
      // A view across the street or from high above may legitimately be obscured.
      if (desired > 12 && !box.containsPoint(cam.position)) continue;
      if (sight.intersectBox(box, hit))
        distance = Math.min(
          distance,
          Math.max(0.12, center.distanceTo(hit) - 0.28),
        );
    }
  }
  if (indoor || distance >= desired) return;
  sight.at(distance, cam.position);
  cam.position.y += 2.37 * (1 - MathUtils.smoothstep(distance, 0.4, 2.91));
  cam.zoom *= MathUtils.clamp(
    cam.position.distanceTo(center) / desired,
    0.32,
    1,
  );
  cam.lookAt(center);
  cam.updateProjectionMatrix();
}
