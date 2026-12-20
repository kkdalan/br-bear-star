import type { Orbit } from "./orbit";
import { bedX, bedZ, type Home } from "../world/buildings/bed";
import { MathUtils, PerspectiveCamera, Vector3 } from "three";
import {
  type Shop,
  lot,
  front,
  ceiling,
  facing,
} from "../world/buildings/dimensions";
const { clamp, smoothstep, degToRad } = MathUtils;
const aim = new Vector3();
export function indoorView(
  cam: PerspectiveCamera,
  x: number,
  y: number,
  z: number,
  halfHeight: number,
) {
  aim.set(x, y, z);
  cam.lookAt(aim);
  frameLens(cam, cam.position.distanceTo(aim), halfHeight);
}
function frameLens(
  cam: PerspectiveCamera,
  distance: number,
  halfHeight: number,
) {
  // Keep a natural perspective even when something limits the camera boom.
  const maxTan = Math.min(
    Math.tan(degToRad(21)),
    Math.tan(degToRad(34)) / cam.aspect,
  );
  const tan = Math.min(
    maxTan,
    (halfHeight * Math.max(1, 0.79 / cam.aspect)) / distance,
  );
  cam.zoom = Math.tan(degToRad(cam.fov / 2)) / tan;
  cam.updateProjectionMatrix();
}

// Move along the player's orbit ray. Independently clamping X/Z (or searching for
// a clearer shoulder) changes the rendered heading without changing the controls.
export function storeCamera(
  cam: PerspectiveCamera,
  p: Vector3,
  shop: Shop,
  zoom: number,
) {
  const sign = facing(shop),
    { w, back } = lot(shop.kind);
  const x = (p.x - shop.x) * sign,
    z = (p.z - shop.z) * sign;
  // Orbit already applied drag, zoom and pitch. Do not overwrite its
  // quaternion or try to fit the whole room when crossing the threshold.
  const view = cam.getWorldDirection(aim);
  const horizontal = Math.max(1e-6, Math.hypot(view.x, view.z));
  const dx = (-view.x * sign) / horizontal,
    dz = (-view.z * sign) / horizontal;
  const edge = w - 0.49;
  const tx =
    Math.abs(dx) < 1e-6 ? Infinity : ((dx > 0 ? edge : -edge) - x) / dx;
  const tz =
    Math.abs(dz) < 1e-6
      ? Infinity
      : ((dz > 0 ? front - 0.44 : -back + 0.98) - z) / dz;
  const wide = 1 - smoothstep(zoom, 0.23, 1),
    close = smoothstep(zoom, 1, 3.65);
  const radius = clamp(4.68 / Math.pow(zoom, 0.54), 2.29, 7.34);
  const height = clamp(1.04 + p.y, 1.04, ceiling - 1.1);

  const reach = Math.max(0, Math.min(radius * horizontal, tx, tz));
  // Keep the player's angles even at the threshold. If there's no space
  // behind the character, move just above the head to see into the shop.
  const wall = 1 - smoothstep(Math.min(tx, tz), 1.1, 4.45);
  const target = height - (view.y * reach) / horizontal;
  const lift =
    height +
    1.32 -
    0.19 * smoothstep(reach, 1.08, 3.1) +
    0.68 * wide -
    0.33 * close;
  const y = clamp(
    MathUtils.lerp(target, Math.max(target, lift), wall),
    0.48,
    ceiling - 0.34,
  );
  // Look over the plush's ears toward the artwork and vanity mirror.
  const gallery =
    shop.kind === "home" ? smoothstep(dz, 0.45, 0.94) * (1 - close) : 0;
  cam.position.set(
    shop.x + sign * clamp(x + dx * reach, -edge, edge),
    MathUtils.lerp(
      y,
      Math.max(y, shop.style === "rose" ? 2.94 : 2.64),
      gallery,
    ),
    shop.z + sign * clamp(z + dz * reach, -back + 0.98, front - 0.44),
  );
  frameLens(
    cam,
    // Wall clearance limits position only. Do not zoom out to compensate.
    radius,
    1.69 + 0.87 * wide - 0.81 * close,
  );
}

// A sleeping plush is the orbit centre, even though its walk position remains beside the bed.
export function bedCamera(
  orbit: Orbit,
  home: Home,
  elapsed: number,
  initial: { yaw: number; pitch: number; zoom: number },
) {
  const cam = orbit.camera;
  const x = home.x + bedX,
    z = home.z + bedZ;
  const yaw = 0.71 + orbit.yaw - initial.yaw,
    pitch = clamp(0.6 + orbit.pitch - initial.pitch, 0.12, 1.46);
  const distance = clamp(4.68 * Math.sqrt(initial.zoom / orbit.zoom), 2.5, 6.3);
  const dx = Math.sin(yaw),
    dz = Math.cos(yaw);
  const { w, back } = lot(home.kind);
  const wallX = (dx < 0 ? w + bedX : w - bedX) - 0.44;
  const wallZ = (dz < 0 ? back + bedZ : front - bedZ) - (dz < 0 ? 1.03 : 0.42);
  const reach = Math.min(
    distance * Math.cos(pitch),
    wallX / Math.max(0.001, Math.abs(dx)),
    wallZ / Math.max(0.001, Math.abs(dz)),
  );
  // Rise above the pillow where the wall leaves little horizontal clearance.
  const lift = Math.min(
    ceiling - 1.55,
    Math.max(
      distance * Math.sin(pitch),
      2.96 * (1 - smoothstep(reach, 1, 3.1)),
    ),
  );
  const blend = smoothstep(elapsed, 0, 1.8);
  const before = cam.quaternion.clone(),
    zoom = cam.zoom;
  const from = cam.position.clone();
  cam.position.set(x + reach * dx, 1.2 + lift, z + reach * dz);
  indoorView(cam, x, 1.2, z, 1.79);
  if (blend < 1) {
    cam.position.lerp(from, 1 - blend);
    cam.quaternion.slerp(before, 1 - blend);
    cam.zoom = MathUtils.lerp(zoom, cam.zoom, blend);
    cam.updateProjectionMatrix();
  }
}
