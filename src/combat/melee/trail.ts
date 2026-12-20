import * as T from "three";
import { shape } from "../../core/shapes";

export function swingTrail(scene: T.Object3D) {
  const mix = T.MathUtils.lerp;
  // A short, tapered ribbon follows positions sampled from the actual moving blade.
  const history: { a: T.Vector3; b: T.Vector3; time: number }[] = [],
    ribbon = new T.BufferGeometry(),
    verts = new T.BufferAttribute(new Float32Array(48 * 3 * 3), 3),
    ink = new T.BufferAttribute(new Float32Array(48 * 3 * 4), 4),
    faces = [];
  for (let i = 0; i < 47; i++)
    for (let j = 0; j < 2; j++) {
      const a = i * 3 + j;
      faces.push(a, a + 1, a + 3, a + 3, a + 1, a + 4);
    }
  ribbon.setIndex(faces);
  ribbon.setAttribute("position", verts);
  ribbon.setAttribute("color", ink);
  const trail = shape(
    scene,
    ribbon,
    new T.MeshBasicMaterial({
      vertexColors: true,
      side: T.DoubleSide,
      transparent: true,
      depthWrite: false,
    }),
    0,
    0,
    0,
  );
  trail.frustumCulled = false;
  trail.castShadow = trail.receiveShadow = trail.visible = false;
  function drawTrail(mode: number, life: number) {
    const duration = mode === 2 ? 0.112 : 0.09;
    while (history.length && life - history[0].time > duration) history.shift();
    trail.visible = history.length > 1;
    if (!trail.visible) return;
    for (let i = 0; i < history.length; i++) {
      const { a, b, time } = history[i],
        fade = 1 - (life - time) / duration;
      for (let j = 0; j < 3; j++) {
        const u = [0.99 - 0.61 * fade, 0.965, 1][j],
          id = 3 * i + j;
        verts.setXYZ(id, mix(a.x, b.x, u), mix(a.y, b.y, u), mix(a.z, b.z, u));
        ink.setXYZW(
          id,
          mode ? (j === 1 ? 0.84 : 0.27) : 1,
          mode ? (j === 1 ? 0.99 : 0.82) : j === 1 ? 0.89 : 0.52,
          mode ? 1 : 0.44,
          [0, 0.97, 0.2][j] * fade * fade,
        );
      }
    }
    ribbon.setDrawRange(0, 12 * (history.length - 1));
    verts.needsUpdate = ink.needsUpdate = true;
  }

  return { history, trail, drawTrail };
}
