import * as T from "three";
import { heightAt, radius, trees } from "../layout";

// This field is shared by the grass colour and the clumps growing above it.
// Sampling in metres keeps large, damp patches separate from the short blades.
function seedStream(seed: number) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}
const random = seedStream(407);
const lattice = Float32Array.from({ length: 256 * 256 }, () => random() - 0.5);
function field(x: number, z: number) {
  const i = Math.floor(x),
    j = Math.floor(z);
  const a = x - i,
    b = z - j;
  const u = a * a * (3 - 2 * a),
    v = b * b * (3 - 2 * b);
  const row = (j & 255) << 8,
    next = ((j + 1) & 255) << 8;
  const l = i & 255,
    r = (i + 1) & 255;
  return (
    (lattice[row + l] * (1 - u) + lattice[row + r] * u) * (1 - v) +
    (lattice[next + l] * (1 - u) + lattice[next + r] * u) * v
  );
}
function patch(x: number, z: number) {
  return (
    field(x * 0.31, z * 0.31) +
    0.57 * field(x * 0.94 + 17, z * 0.94) +
    0.34 * field(x * 2.3, z * 2.3)
  );
}

export function paintLawn(c: CanvasRenderingContext2D, lawn: Path2D) {
  const layer = document.createElement("canvas");
  const size = (layer.width = layer.height = 1024);
  const paint = layer.getContext("2d")!;
  const image = paint.createImageData(size, size);
  const rng = seedStream(713);
  const span = radius * 2;
  let i = 0;
  for (let row = 0; row < size; row++) {
    const z = (row / size - 0.5) * span;
    for (let col = 0; col < size; col++) {
      const x = (col / size - 0.5) * span;
      const tone = patch(x, z);
      const grain = (rng() - 0.5) * 13 + field(x * 8, z * 8) * 11;
      image.data[i++] = 107 + 62 * tone + grain;
      image.data[i++] = 161 + 41 * tone + grain;
      image.data[i++] = 83 - 15 * tone + grain * 0.68;
      image.data[i++] = 255;
    }
  }
  paint.putImageData(image, 0, 0);
  c.save();
  c.clip(lawn);
  c.drawImage(layer, -radius, -radius, span, span);
  // Sky occlusion is broad and stationary. Direct sunlight and its detailed
  // cast shadow are computed separately from the actual branches and leaves.
  for (const [x, z] of trees) {
    const shade = c.createRadialGradient(x, z, 0.28, x, z, 3.6);
    shade.addColorStop(0, "#163f32b0");
    shade.addColorStop(0.36, "#22564072");
    shade.addColorStop(0.72, "#20614e26");
    shade.addColorStop(1, "#26644500");
    c.fillStyle = shade;
    c.fillRect(x - 3.6, z - 3.6, 7.2, 7.2);
  }
  c.restore();
}

// Fine blades break up the flat lawn between the larger, moulded sprigs.
// One shared cluster, with cool bases and translucent yellow-green tips.
function tuft() {
  const mesh = new T.BufferGeometry();
  const points: number[] = [],
    normals: number[] = [],
    colors: number[] = [];
  for (let j = 0; j < 6; j++) {
    const a = j * 2.4,
      s = Math.sin(a),
      c = Math.cos(a);
    const x = 0.31 * s,
      z = 0.31 * c,
      h = 0.74 + 0.24 * Math.cos(3.9 * j),
      w = 0.085;
    points.push(
      x - c * w,
      -0.075,
      z + s * w,
      x + c * w,
      -0.075,
      z - s * w,
      x + 0.39 * s + 0.21,
      h,
      z + 0.48 * c,
    );
    normals.push(
      s * 0.35,
      0.94,
      c * 0.35,
      s * 0.35,
      0.94,
      c * 0.35,
      s * 0.52,
      0.85,
      c * 0.52,
    );
    colors.push(0.44, 0.58, 0.48, 0.53, 0.65, 0.5, 1.44, 1.32, 0.95);
  }
  mesh.setAttribute("position", new T.Float32BufferAttribute(points, 3));
  mesh.setAttribute("normal", new T.Float32BufferAttribute(normals, 3));
  mesh.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  return mesh;
}
export function plantTurf(
  scene: T.Scene,
  isMeadow: (x: number, z: number) => boolean,
) {
  const mat = new T.MeshLambertMaterial({
    side: T.DoubleSide,
    vertexColors: true,
  });
  // Each paper-thin sliver represents a cluster; both faces share its upward normal.
  mat.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <normal_fragment_begin>",
      "#include <normal_fragment_begin>\n normal *= faceDirection;",
    );
  };
  const rng = seedStream(1741);
  const count = 46500;
  const grass = new T.InstancedMesh(tuft(), mat, count);
  const temp = new T.Object3D(),
    base = new T.Color(0x53894d),
    light = new T.Color(0xadc65d),
    tint = new T.Color();
  let n = 0;
  for (let i = 0; i < count; i++) {
    const x = (rng() - 0.5) * 52,
      z = (rng() - 0.5) * 52;
    if (!isMeadow(x, z)) continue;
    const clump = field(x * 1.61, z * 1.61);
    const h =
      (0.06 + 0.116 * rng()) *
      (1 + 0.76 * clump) *
      (0.48 +
        0.52 * T.MathUtils.smoothstep(Math.hypot(x * 0.61, z), 1.32, 2.5));
    temp.position.set(x, heightAt(x, z), z);
    temp.rotation.y = rng() * Math.PI * 2;
    temp.scale.set(h * 1.23, h, h * 1.23);
    temp.updateMatrix();
    grass.setMatrixAt(n, temp.matrix);
    const u = T.MathUtils.clamp(
      0.32 + 0.47 * patch(x, z) + (rng() - 0.5) * 0.54,
      0,
      1,
    );
    grass.setColorAt(n++, tint.copy(base).lerp(light, u));
  }
  grass.count = n;
  // Draw against the opaque world but leave ground markers legible through the fine tips.
  mat.depthWrite = false;
  grass.renderOrder = 1;
  grass.receiveShadow = true;
  grass.name = "meadow-grass";
  scene.add(grass);
}

// A small repeatable detail layer keeps the lawn legible when zoomed in.
// Use mipmaps for distant grass and only apply it to the green part of the map.
export function terrainMaterial(map: T.Texture) {
  const tile = document.createElement("canvas");
  const size = (tile.width = tile.height = 512);
  const c = tile.getContext("2d")!;
  c.fillStyle = "#808080";
  c.fillRect(0, 0, size, size);
  const rng = seedStream(196);
  for (let i = 0; i < 32000; i++) {
    const x = rng() * size,
      y = rng() * size;
    const a = rng() * Math.PI + Math.sin((4 * Math.PI * x) / size) * 0.52;
    const length = 2 + rng() * 8,
      dx = Math.cos(a) * length,
      dy = Math.sin(a) * length;
    c.strokeStyle = i % 2 ? "#f9f9f959" : "#15151552";
    c.lineWidth = 0.8 + rng() * 1.32;
    // Repeat the boundary strokes on the opposite side to hide tile edges.
    const wrapX = x < 12 ? size : x > size - 12 ? -size : 0;
    const wrapY = y < 12 ? size : y > size - 12 ? -size : 0;
    const stroke = (u: number, v: number) => {
      c.moveTo(u, v);
      c.lineTo(u + dx, v + dy);
    };
    c.beginPath();
    stroke(x, y);
    if (wrapX) stroke(x + wrapX, y);
    if (wrapY) stroke(x, y + wrapY);
    if (wrapX && wrapY) stroke(x + wrapX, y + wrapY);
    c.stroke();
  }
  const fibre = new T.CanvasTexture(tile);
  fibre.wrapS = fibre.wrapT = T.RepeatWrapping;
  fibre.anisotropy = 4;
  const material = new T.MeshStandardMaterial({ map, roughness: 0.94 });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.grassFibre = { value: fibre };
    shader.fragmentShader =
      "uniform sampler2D grassFibre;\n" +
      shader.fragmentShader.replace(
        "#include <map_fragment>",
        `
      #include <map_fragment>
      float grassAmount = smoothstep(.012,.085,diffuseColor.g - diffuseColor.r);
      float grain = texture2D(grassFibre,vMapUv*16.).r - .51;
      diffuseColor.rgb *= 1. + grassAmount*grain*.90;`,
      );
  };
  return material;
}
