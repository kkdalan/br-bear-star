import * as T from "three";
const V = T.Vector3,
  S = T.MathUtils.smoothstep;
// Arc-length frames drive the original striped tube and its fur together. The last
// joint also carries the round tip used for hit detection.
export function tailRig(tail: T.Group) {
  const tube = tail.children.find(
    (o) => o instanceof T.Mesh && o.geometry instanceof T.TubeGeometry,
  ) as T.Mesh<T.TubeGeometry>;
  const cap = tail.children.find((o) => o !== tube)!;
  const path = tube.geometry.parameters.path;
  const n = 32;
  const rest = Array.from({ length: n + 1 }, (_, i) => path.getPointAt(i / n));
  const chain = rest.map((p) => p.clone()),
    mat = rest.map(() => new T.Matrix4());
  const basis = new T.Euler(),
    v = new V(),
    a = new V(),
    b = new V();
  const parts: {
    position: T.BufferAttribute;
    normal: T.BufferAttribute;
    uv: T.BufferAttribute;
    points: T.TypedArray;
    normals: T.TypedArray;
  }[] = [];
  tube.traverse((o) => {
    if (!(o instanceof T.Mesh)) return;
    const { position, normal, uv } = o.geometry.attributes;
    parts.push({
      position,
      normal,
      uv,
      points: position.array.slice(),
      normals: normal.array.slice(),
    });
  });
  // Interpolate original surface sections by their distance along the tail,
  // so the stripes follow the bend without changing their spacing.
  let dirty = false,
    active = false;
  return {
    cap,
    bend(t: number) {
      if (!t && !active) return;
      active = !!t;
      dirty = true;
      for (let i = 0; i <= n; i++) {
        const u = i / n;
        // The base changes direction first. The tip takes another 70 ms to catch up.
        const delay = 0.07 * u,
          phase = t - delay;
        const whip = S(phase, 0.105, 0.185) - S(phase, 0.185, 0.285);
        const coil = S(t, 0.02, 0.125) - S(t, 0.125, 0.245);
        const recoil = S(phase, 0.174, 0.262) - S(phase, 0.262, 0.384);
        const settle = S(phase, 0.285, 0.35) - S(phase, 0.35, 0.44);
        const curve =
          (u - 0.45) *
          (-1.63 * coil + 2.21 * whip - 1.65 * recoil + 0.67 * settle);
        const lift =
          (u - 0.47) *
          (1.51 * coil + 0.94 * whip - 1.64 * recoil + 0.63 * settle);
        basis.set(lift, curve, 0, "YXZ");
        const m = mat[i].makeRotationFromEuler(basis);
        if (i > 0) {
          v.subVectors(rest[i], rest[i - 1]).applyMatrix4(m);
          chain[i].copy(chain[i - 1]).add(v);
        }
        m.setPosition(v.copy(rest[i]).applyMatrix4(m).negate().add(chain[i]));
      }
      cap.position.copy(chain[n]);
    },
    update() {
      if (!dirty) return;
      dirty = false;
      for (const { position, normal, uv, points, normals } of parts) {
        if (!active) {
          position.array.set(points);
          normal.array.set(normals);
        } else
          for (let j = 0; j < position.count; j++) {
            const u = n * uv.getX(j),
              i = Math.min(n - 1, Math.floor(u)),
              blend = u - i;
            v.fromArray(points, j * 3);
            a.copy(v)
              .applyMatrix4(mat[i])
              .lerp(b.copy(v).applyMatrix4(mat[i + 1]), blend)
              .toArray(position.array, 3 * j);
            v.fromArray(normals, j * 3);
            a.copy(v)
              .transformDirection(mat[i])
              .lerp(b.copy(v).transformDirection(mat[i + 1]), blend)
              .normalize()
              .toArray(normal.array, 3 * j);
          }
        position.needsUpdate = normal.needsUpdate = true;
      }
    },
  };
}
