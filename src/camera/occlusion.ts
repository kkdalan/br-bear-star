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
    if (!volumes) {
      // Pooled forest trees move between sites. Test the current trunk and crown
      // against the camera-to-player segment, never the trees behind the player.
      if (
        object.name.startsWith("wayside-") ||
        object.name === "grove-forest"
      ) {
        const { x, y, z } = object.position;
        const forest = x > -40 && x < 19 && z < -110 && z > -218;
        let clipped = false;
        if (forest && y > -50) {
          const dx = center.x - cam.position.x,
            dz = center.z - cam.position.z;
          const t =
            ((x - cam.position.x) * dx + (z - cam.position.z) * dz) /
            Math.max(0.01, dx * dx + dz * dz);
          const u = Math.max(0, Math.min(1, t));
          const dy = cam.position.y + (center.y - cam.position.y) * u - y;
          const size = object.scale.x;
          const r = (dy > 1.44 * size ? 3.45 : 0.54) * size + 0.48;
          clipped =
            t < 1 &&
            dy < 11.8 * size &&
            dy > -0.8 &&
            (x - cam.position.x - u * dx) ** 2 +
              (z - cam.position.z - u * dz) ** 2 <
              r * r;
        }
        clipExterior(object, clipped);
      }
      continue;
    }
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
