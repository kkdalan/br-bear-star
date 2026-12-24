import * as T from "three";

// Sample the deformed mesh by triangle area so the pile stays even at UV poles.
// Each tuft is a tapered, curved strip. The same material as the skin carries
// the tabby markings through to the tips, including across the UV seam.
export function groom(
  mesh: T.Mesh,
  count: number,
  length: number,
  curly: boolean,
  face:
    | boolean
    | "puppy"
    | "bunny"
    | "bunnyEar"
    | "bunnyCream"
    | "pom"
    | { y: number; width: number; height: number } = false,
) {
  const geo = mesh.geometry,
    index = geo.index!;
  const { position, normal, uv } = geo.attributes;
  const a = new T.Vector3(),
    b = new T.Vector3(),
    c = new T.Vector3();
  const areas = new Float32Array(index.count / 3);
  let area = 0,
    seed = 781;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  for (let i = 0; i < areas.length; i++) {
    a.fromBufferAttribute(position, index.getX(3 * i));
    b.fromBufferAttribute(position, index.getX(3 * i + 1));
    c.fromBufferAttribute(position, index.getX(3 * i + 2));
    area += b.sub(a).cross(c.sub(a)).length();
    areas[i] = area;
  }
  const steps = curly ? 3 : 2,
    size = steps * 2 + 1;
  const pos = new Float32Array(count * size * 3),
    normals = new Float32Array(pos.length),
    uvs = new Float32Array(count * size * 2);
  // Only the playable plush characters use the growing-coat morph.
  const growth =
    face === "bunny" ||
    face === "bunnyEar" ||
    face === "bunnyCream" ||
    face === "pom"
      ? undefined
      : new Float32Array(pos.length);
  const triangles = new Uint32Array(count * (size - 2) * 3);
  const root = new T.Vector3(),
    n = new T.Vector3(),
    t = new T.Vector3(),
    up = new T.Vector3(),
    dir = new T.Vector3(),
    across = new T.Vector3();
  const current = new T.Vector3(),
    lighting = new T.Vector3();
  let j = 0,
    ix = 0;
  for (let k = 0; k < count; k++) {
    const target = random() * area;
    let lo = 0,
      hi = areas.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (areas[mid] < target) lo = mid + 1;
      else hi = mid;
    }
    const u = Math.sqrt(random()),
      v = random(),
      weights = [1 - u, u * (1 - v), u * v];
    root.setScalar(0);
    n.setScalar(0);
    let texX = 0,
      texY = 0;
    for (let m = 0; m < 3; m++) {
      const idx = index.getX(lo * 3 + m),
        w = weights[m];
      root.addScaledVector(a.fromBufferAttribute(position, idx), w);
      n.addScaledVector(a.fromBufferAttribute(normal, idx), w);
      texX += uv.getX(idx) * w;
      texY += uv.getY(idx) * w;
    }
    n.normalize();
    const { x, y, z } = root;
    t.set(n.z, 0, -n.x).normalize();
    up.crossVectors(n, t);
    // Brush the kitten's fur out from the nose. Adjacent teddy fibers curl together.
    const whirl =
      Math.sin(24 * x + 7 * Math.sin(9 * y)) + Math.cos(21 * z + 15 * y);
    const rabbit = face === "bunny";
    const cream = face === "bunnyCream" || face === "pom";
    const ear = face === "bunnyEar";
    let direction: number;
    if (ear) direction = 0.084 * whirl + 0.11 * (random() - 0.5);
    else if (face === "pom")
      direction = Math.atan2(x * n.z, y - 0.16) + 0.06 * whirl;
    else if (rabbit)
      direction =
        z < 0.15
          ? Math.atan2(-x, y - 0.574) + 0.1 * whirl + 0.17 * (random() - 0.5)
          : Math.atan2(x * 1.47, y + 0.18 - 0.62 * Math.abs(x)) +
            0.065 * whirl +
            0.22 * (random() - 0.5);
    else
      direction = curly
        ? whirl * 2.7 + random() * 0.82
        : Math.atan2(x * 1.8, -0.9 - y) +
          0.16 * whirl +
          0.32 * (random() - 0.5);
    dir
      .copy(t)
      .multiplyScalar(Math.sin(direction))
      .addScaledVector(up, Math.cos(direction));
    if (ear) {
      // Follow the turn at the tip of the folded ear, on both sides.
      const angle =
        x < 0
          ? -0.339
          : 0.23 + 2.22 * T.MathUtils.smoothstep(texX, 0.405, 0.817);
      dir.set(Math.sin(angle), Math.cos(angle), 0.1);
      dir
        .addScaledVector(n, -n.dot(dir))
        .normalize()
        .applyAxisAngle(n, direction);
    }
    across.crossVectors(dir, n);
    const clear =
      face &&
      !rabbit &&
      !ear &&
      !cream &&
      z > 0.55 &&
      (Math.hypot(Math.abs(x) - 0.38, y - (curly ? 0.1 : -0.14)) <
        (curly ? 0.144 : 0.31) ||
        (curly
          ? Math.hypot(x * 1.69, (y + 0.3) * 2.16) < 1.02
          : Math.abs(x) < 0.27 && y < -0.1));
    // Roots are in unit skull coordinates. Match the sewn patch in head
    // space and taper both the original curls and subsequent growth.
    const muzzle =
      typeof face === "object" && z > 0.47
        ? T.MathUtils.smoothstep(
            Math.hypot(
              (x * mesh.scale.x) / face.width,
              (y * mesh.scale.y - face.y) / face.height,
            ),
            1.02,
            1.36,
          )
        : face === "puppy" && z > 0.47
          ? T.MathUtils.smoothstep(
              Math.hypot(x / 0.518, (y + 0.328) / 0.478),
              1.08,
              1.52,
            )
          : 1;
    const trim =
      rabbit && z > 0.15
        ? 0.18 +
          0.82 *
            T.MathUtils.smoothstep(
              Math.min(
                Math.hypot(Math.abs(x) - 0.425, y - 0.127),
                Math.hypot(x * 0.78, (y + 0.225) * 0.72),
              ),
              0.085,
              0.22,
            )
        : typeof face === "object"
          ? muzzle
          : 0.12 + 0.88 * muzzle;
    const len =
      length * (0.61 + 0.68 * random()) * (clear ? Math.min(0.23, trim) : trim);
    const width =
      length *
      trim *
      (rabbit || ear ? 0.026 : cream ? 0.047 : curly ? 0.15 : 0.086) *
      (0.65 + 0.62 * random());
    const tilt = (random() - 0.5) * (rabbit || ear ? 0.404 : 0.6);
    const brow =
      face && z > 0.48
        ? T.MathUtils.smoothstep(
            Math.hypot(Math.abs(x) - 0.37, y - (curly ? 0.08 : -0.14)),
            curly ? 0.19 : 0.31,
            curly ? 0.41 : 0.48,
          )
        : 1;
    const first = j;
    for (let h = 0; h <= steps; h++) {
      const f = h / steps,
        sweep = curly ? Math.sin(f * 2.33) : f;
      current
        .copy(root)
        .addScaledVector(
          n,
          len * ((curly ? 0.65 : 0.45) * Math.sin(f * 1.9) - 0.1),
        )
        .addScaledVector(dir, len * sweep)
        .addScaledVector(
          across,
          len * (tilt * f * f + (curly ? 0.49 * f * f : 0)),
        );
      lighting
        .copy(n)
        .addScaledVector(dir, curly ? 0.32 * (f - 0.36) : 0.07)
        .addScaledVector(across, tilt * 0.41)
        .normalize();
      for (let side = -1; side <= 1; side += 2) {
        a.copy(current)
          .addScaledVector(across, side * width * (1 - f))
          .toArray(pos, j * 3);
        lighting.toArray(normals, j * 3);
        // Keep the roots fixed and protect the eye sockets and embroidered features.
        if (growth && !clear && length > 0.019) {
          const extra =
            f *
            brow *
            muzzle *
            (face ? 0.275 : Math.min(0.21, length * 1.48)) *
            (len / length);
          a.copy(n)
            .multiplyScalar(extra * (curly ? 0.88 : 0.73))
            .addScaledVector(dir, extra * (curly ? sweep * 0.64 : 0.46));
          a.y -= extra * f * (face ? 0.29 : 0.59);
          a.toArray(growth, j * 3);
        }
        // Preserve both ear UVs under the pile. Pack the per-strand tint
        // into whole bands beyond the ear's original [0, 1.38] range.
        uvs[j * 2] = rabbit || cream ? 1 + v : ear ? 2 + texX : texX;
        uvs[j * 2 + 1] =
          rabbit || cream ? f : ear ? texY + 2 * Math.floor(v * 9) : texY;
        j++;
        if (h === steps) break;
      }
    }
    for (let m = first; m < j - 2; m++) {
      const odd = (m - first) % 2;
      triangles[ix++] = m + odd;
      triangles[ix++] = m + 1 - odd;
      triangles[ix++] = m + 2;
    }
  }
  const strands = new T.BufferGeometry();
  strands.setAttribute("position", new T.BufferAttribute(pos, 3));
  strands.setAttribute("normal", new T.BufferAttribute(normals, 3));
  strands.setAttribute("uv", new T.BufferAttribute(uvs, 2));
  strands.setIndex(new T.BufferAttribute(triangles, 1));
  if (growth) {
    strands.morphTargetsRelative = true;
    strands.morphAttributes.position = [new T.BufferAttribute(growth, 3)];
  }
  const fibers = new T.Mesh(strands, mesh.material);
  fibers.name = "plush-pile";
  fibers.receiveShadow = true;
  mesh.add(fibers);
}
