import * as T from "three";
import type { Friend } from "../../characters/friends";
import { footReach } from "../../characters/feet";
const V = T.Vector3,
  Q = T.Quaternion,
  down = new V(0, -1, 0),
  tipAxis = new V(0, 1, 0);
// Plant the soles in world space. The stuffed hips turn above them without dragging the feet.
export function stepFeet(
  mode: number,
  f: Friend,
  lead: number,
  step: number,
  shift: number,
  spin: number,
  air: number,
  landing: number,
  tuck: number,
) {
  const body = f.body,
    hip = new V(),
    q = new Q(),
    rotation = new Q();
  body.updateWorldMatrix(true, false);
  q.copy(body.quaternion).invert();
  f.legs.forEach((leg, i) => {
    const s = i * 2 - 1,
      front = s === lead;
    const travel = front ? step : shift;
    const toe = front ? -0.22 * Math.sin(Math.PI * step) : 0.31 * step;
    const high = (front ? 0.099 : 0.054) * Math.sin(Math.PI * travel);
    const extent = mode === 2 ? 0.395 : mode === 1 ? 0.3 : 0.38;
    const x = s * (0.308 + 0.036 * step),
      z = extent * (front ? 1 : 0.53) * travel;
    const bearing = spin + (front ? -0.075 : 0.17) * s * step;
    hip.set(
      x,
      footReach(toe, leg.scale.y, leg.scale.z) + high + air - 0.07 * landing,
      z,
    );
    hip.applyAxisAngle(tipAxis, spin);
    hip.sub(body.position).applyQuaternion(q);
    leg.position.copy(hip);
    rotation.setFromEuler(new T.Euler(toe, bearing, 0, "YXZ"));
    leg.quaternion.copy(q).multiply(rotation);
    // A planted leg can pivot but its hip must stay inside the jacket. Release
    // the ground constraint as the dog leaps, then replant as he touches down.
    const limit = Math.min(
      1,
      0.327 / Math.max(0.001, Math.hypot(hip.x, hip.z)),
    );
    leg.position.set(hip.x * limit, Math.max(0.452, hip.y), hip.z * limit);
    if (tuck) {
      leg.position.lerp(hip.set(s * 0.263, 0.515 + 0.025 * s, -0.017), tuck);
      rotation.setFromEuler(
        new T.Euler(0.53 + 0.23 * s, s * 0.12, s * 0.078, "YXZ"),
      );
      leg.quaternion.slerp(rotation, tuck);
    }
  });
}
export function armAt(arm: T.Object3D, x: number, y: number, z: number) {
  arm.quaternion.setFromUnitVectors(down, new V(x, y, z).normalize());
}
