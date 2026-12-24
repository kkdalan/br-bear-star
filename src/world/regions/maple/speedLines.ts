import * as T from "three";

// All ribbons share one mesh. Sample the actual arc at earlier times, so
// trail length follows speed and stays independent of the render frame rate.
export function speedLines(stage: T.Group) {
  const steps = 12,
    capacity = 24 * (steps + 1) * 3;
  const geometry = new T.BufferGeometry();
  const vertices = new T.BufferAttribute(new Float32Array(capacity * 3), 3);
  const colors = new T.BufferAttribute(new Float32Array(capacity * 4), 4);
  geometry.setAttribute("position", vertices.setUsage(T.DynamicDrawUsage));
  geometry.setAttribute("color", colors.setUsage(T.DynamicDrawUsage));
  const indices = [];
  for (let i = 0; i < capacity; i += 3) {
    if (i % ((steps + 1) * 3) === steps * 3) continue;
    for (const k of [i, i + 1])
      indices.push(k, k + 1, k + 3, k + 3, k + 1, k + 4);
  }
  geometry.setIndex(indices);
  const mesh = new T.Mesh(
    geometry,
    new T.MeshBasicMaterial({
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      vertexColors: true,
    }),
  );
  mesh.material.forceSinglePass = true;
  mesh.frustumCulled = false;
  mesh.visible = false;
  mesh.renderOrder = 1;
  stage.add(mesh);
  const point = new T.Vector3();
  const ice = new T.Color(0xbfdfff),
    ink = new T.Color(0x192042),
    silver = new T.Color(0xf3fbff);
  let n = 0;
  function ribbon(
    color: T.Color,
    alpha: number,
    width: number,
    vertical: boolean,
    sample: (out: T.Vector3, f: number) => void,
  ) {
    for (let i = 0; i <= steps; i++) {
      const f = i / steps;
      sample(point, f);
      const taper = Math.sin(Math.PI * f);
      for (let k = -1; k <= 1; k++) {
        const w = k * width * taper;
        vertices.setXYZ(
          n,
          point.x + (vertical ? w : 0),
          point.y + (vertical ? 0 : w),
          point.z,
        );
        colors.setXYZW(
          n++,
          color.r,
          color.g,
          color.b,
          k === 0 ? alpha * Math.sqrt(taper) : 0,
        );
      }
    }
  }
  function show(name: string) {
    mesh.name = name;
    geometry.setDrawRange(0, (n / (3 * (steps + 1))) * steps * 12);
    vertices.needsUpdate = colors.needsUpdate = true;
    mesh.visible = true;
    n = 0;
  }
  const heights = [0.27, 0.43, 0.91, 1.16, 1.52, 1.67, 2.06];
  function dash(
    age: number,
    duration: number,
    at: (out: T.Vector3, t: number) => void,
  ) {
    // Thin, separated slipstreams from the ears, shoulders and trailing feet.
    const fade = 1 - T.MathUtils.smoothstep(age, duration - 0.13, duration);
    for (let i = 0; i < heights.length; i++) {
      const y = heights[i];
      const lag = 0.105 + 0.019 * ((i * 5) % 7);
      ribbon(
        i % 3 ? ice : silver,
        fade * (i % 3 ? 0.51 : 0.82),
        i % 3 ? 0.033 : 0.057,
        false,
        (out, f) => {
          at(out, Math.max(0, age - lag * f));
          out.y += y + (y - 1) * 0.17 * f;
          out.z += 0.29 * Math.sin(i * 8.3);
        },
      );
    }
    show("飛躍風切線");
  }
  function vanish(age: number, perch: T.Vector3) {
    // Dark tapered strokes read against the lunar disc. Short silver accents
    // remain visible beyond its rim. The base chases the tips up into the sky.
    if (age < 0 || age >= 0.29) return;
    const fade = 1 - T.MathUtils.smoothstep(age, 0.068, 0.29);
    for (let i = 0; i < 24; i++) {
      const x = (((i * 17) % 24) - 11.5) / 22;
      const lift = age * age * (58 + (i % 5) * 7);
      const bottom = lift + 0.025 + Math.abs(x) * 0.53 + (i % 4) * 0.19;
      const top =
        lift * 0.38 +
        2.41 +
        (i % 7) * 0.37 +
        2.32 * T.MathUtils.smoothstep(age, 0, 0.094);
      ribbon(
        i % 3 ? ink : silver,
        fade * (i % 3 ? 0.92 : 0.95),
        i % 4 ? 0.026 : 0.074,
        true,
        (out, f) => {
          const h = T.MathUtils.lerp(bottom, top, f);
          out.copy(perch);
          out.x += x * (1 - 0.078 * h) - 0.076 * h;
          out.y += h;
          out.z -= h * 0.06;
        },
      );
    }
    show("月下瞬身線");
  }
  return {
    dash,
    vanish,
    clear: () => {
      mesh.visible = false;
    },
  };
}
