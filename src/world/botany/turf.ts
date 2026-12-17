import { radius, trees } from "../layout";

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

export { terrainMaterial } from "../../render/surfaces";
export { plantTurf, grassField } from "./grass";
