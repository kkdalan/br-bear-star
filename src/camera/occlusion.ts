import { Box3, Object3D, PerspectiveCamera, Ray, Vector3 } from "three";

const behindEye = new WeakSet<Object3D>();
// Clip each exterior as a unit, never the street or the other actors.
const ray = new Ray(),
  hit = new Vector3();
function clipExterior(object: Object3D, clipped: boolean) {
  if (clipped === behindEye.has(object)) return;
  if (clipped) behindEye.add(object);
  else behindEye.delete(object);
  // The normal camera and pointer both use the world layer. Leave other
  // layer flags and the door, materials and collision volumes intact.
  object.traverse((part) => {
    if (clipped) part.layers.disable(0);
    else part.layers.enable(0);
  });
}

export function updateOcclusion(
  scenery: Object3D[],
  cam: PerspectiveCamera,
  center: Vector3,
  actor: Vector3,
  dt = 0,
) {
  // Do not clip a shop beside the character or a building in an overhead view.
  const portrait =
    Math.hypot(center.x, center.z) < 3 && cam.position.y < center.y + 2;
  const distanceSq = cam.position.distanceToSquared(center);
  ray.origin.copy(cam.position);
  ray.direction.subVectors(center, cam.position).normalize();
  for (const object of scenery) {
    const { volumes, cutaway, sightline } = object.userData.occluder;
    if (!volumes) continue;
    const indoor = cutaway?.(actor, dt);
    const clipped =
      !indoor &&
      (volumes as Box3[]).some((box) => {
        if (box.containsPoint(center)) return false;
        // The court is enclosed. A wall can hide the entire fight even
        // with the camera well beyond it or just above its parapet.
        if (
          sightline &&
          ray.intersectBox(box, hit) &&
          hit.distanceToSquared(cam.position) < distanceSq
        )
          return true;
        if (cam.position.y > box.max.y) return false;
        const gap = box.distanceToPoint(cam.position);
        // In the narrow passage between shops allow the width of the
        // opening group portrait. Distant buildings can still block the view.
        return (
          gap < 0.1 ||
          (portrait && gap < 1.6 && box.distanceToPoint(center) < 4.5)
        );
      });
    clipExterior(object, clipped);
  }
}
