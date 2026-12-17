import { Box3, MathUtils, Object3D, Ray, Vector3 } from "three";

const sight = new Ray(),
  hit = new Vector3();
function hidesPlush(box: Box3, eye: Vector3, actor: Vector3) {
  sight.origin.copy(eye);
  for (const height of [0.38, 1.94, 2.58]) {
    sight.direction.copy(actor).sub(eye);
    sight.direction.y += height;
    const distance = sight.direction.lengthSq();
    sight.direction.normalize();
    if (sight.intersectBox(box, hit) && hit.distanceToSquared(eye) < distance)
      return true;
  }
  return box.containsPoint(eye);
}

export function updateOcclusion(
  scenery: Object3D[],
  cam: Vector3,
  center: Vector3,
  actor: Vector3,
) {
  const ray = center.clone().sub(cam);
  ray.y = 0;
  const span = Math.max(ray.lengthSq(), 1e-8);
  // Protect the upper silhouette as well as the waist. The clearance narrows
  // toward the lens, so distant objects still frame the edges of the shot.
  for (const object of scenery) {
    const { radius, top, base, trunk, volumes, cutaway } =
      object.userData.occluder;
    if (volumes) {
      object.visible =
        !cutaway?.(actor) &&
        !volumes.some((box: Box3) => hidesPlush(box, cam, actor));
      continue;
    }
    const offset = object.position.clone().sub(cam);
    offset.y = 0;
    const u = MathUtils.clamp(offset.dot(ray) / span, 0, 1);
    const y = cam.y * (1 - u) + center.y * u - object.position.y;
    const separation = offset.distanceTo(ray.clone().multiplyScalar(u));
    object.visible =
      u === 1 ||
      y > top + u * 1.03 ||
      separation > (y + u * 1.03 < base ? trunk : radius) + u * 0.94;
  }
}
