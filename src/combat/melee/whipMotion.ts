import * as T from "three";
import type { ContactSampler } from "./motion";
import { restVine } from "../../items/vine";

const S = T.MathUtils.smoothstep;
const up = new T.Vector3(0, 1, 0);

// Solve the lash in character space so the tip can trail the rotating hand.
// Convert the same centreline back to grip space for the segmented mesh.
export function whipMotion(check: ContactSampler["check"]) {
  // Keep the previous sweep in character space across queued hits.
  const last = restVine.map(() => new T.Vector3());
  const previous = restVine.map(() => new T.Vector3());
  let lastTime = 0;
  const relative = new T.Matrix4(),
    inverse = new T.Matrix4();
  const start = new T.Vector3(),
    free = new T.Vector3(),
    end = new T.Vector3(),
    vector = new T.Vector3();
  const local = new T.Vector3(),
    from = new T.Vector3(),
    target = new T.Vector3();
  return (
    root: T.Object3D,
    grip: T.Object3D,
    t: number,
    at: number,
    rest: number,
    sign: number,
    finish: boolean,
    linked: boolean,
    reach: number,
  ) => {
    const lash = grip.getObjectByName("rose-lash")!;
    const elapsed = t - at;
    if (linked && t < lastTime)
      previous.forEach((point, i) => point.copy(last[i]));
    lastTime = t;
    const open =
      (linked ? 1 : S(t, 0, at * 0.54)) * (1 - S(elapsed, rest * 0.55, rest));
    lash.visible = open > 0.001;
    grip.getObjectByName("rose-coil")!.visible = !lash.visible;
    if (!lash.visible) return;
    lash.updateWorldMatrix(true, false);
    relative.copy(root.matrixWorld).invert().multiply(lash.matrixWorld);
    inverse.copy(relative).invert();
    start.setFromMatrixPosition(relative);
    from.copy(start);
    free.copy(start);
    target.set(0, 1.02, reach).sub(start);
    const yaw = Math.atan2(target.x, target.z);
    const tilt = Math.atan2(target.y, Math.hypot(target.x, target.z));
    const n = lash.children.length;
    const snap = S(Math.abs(elapsed), 0.004, 0.094);
    const striking = elapsed > -0.09 && elapsed < 0.103;
    const strength = finish ? 1.58 : 1.31;
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n;
      // The reversal travels from the handle to the free end over 180 ms.
      const delay = elapsed + 0.18 * (1 - u);
      const wave = Math.sin(37 * delay - 2.6 * u);
      const sweep = 1 - 2 * S(delay, -0.055, 0.235);
      const curl = strength * wave + 1.05 * sweep;
      const side = sign * snap * curl;
      const elevation = snap * (0.27 + 0.81 * Math.cos(37 * delay - 2.6 * u));
      const azimuth = yaw + (finish ? side * 0.61 : side);
      const lift =
        tilt +
        (finish
          ? elevation * 0.74 + snap * (elapsed < 0 ? 0.84 : -0.22)
          : elevation);
      const flat = Math.cos(lift);
      vector.set(
        Math.sin(azimuth) * flat,
        Math.sin(lift),
        Math.cos(azimuth) * flat,
      );
      free.addScaledVector(vector, ((reach - 0.36) * grip.scale.y) / n);
      end.copy(free);
      if (open < 1) {
        local.copy(restVine[i]).applyMatrix4(relative);
        // Unfurl the base first and gather the tip last.
        end.lerp(local, 1 - S(open, u * 0.36, 0.64 + u * 0.36));
      }
      if (linked && t < at * 0.47)
        end.lerp(previous[i], 1 - S(t, 0, at * 0.47));
      end.y = Math.max(0.1, end.y);
      last[i].copy(end);
      const node = lash.children[i];
      node.position.copy(start).applyMatrix4(inverse);
      vector.copy(end).applyMatrix4(inverse).sub(node.position);
      const length = vector.length();
      node.children[0].scale.y = length;
      node.children[0].position.y = length * 0.5;
      node.quaternion.setFromUnitVectors(up, vector.normalize());
      if (striking && (i % 4 === 3 || i === n - 1)) {
        check(from, end, 0.13);
        from.copy(end);
      }
      start.copy(end);
    }
  };
}
