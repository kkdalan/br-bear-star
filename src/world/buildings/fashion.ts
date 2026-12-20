import {
  Group,
  Mesh,
  InstancedMesh,
  MathUtils,
  SphereGeometry,
  CatmullRomCurve3,
  TubeGeometry,
  Vector3,
  type BufferGeometry,
  type Material,
} from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { catStyle, outfitModel } from "../../items/garments";
import { metal } from "../../items/materials";
import { Bricks, brass, finishMould, sides } from "./kit";

const dresses = ["rose", "tweed", "moonBoutique"] as const;
const jackets = ["galaBoutique", "duffleBoutique", "captainBoutique"] as const;
const hook = finishMould(
  new TubeGeometry(
    new CatmullRomCurve3([
      new Vector3(0, -0.166, 0.008),
      new Vector3(0, -0.076, 0.008),
      new Vector3(-0.012, -0.022, 0.05),
      new Vector3(-0.052, 0.03, 0.03),
      new Vector3(-0.026, 0.039, -0.019),
      new Vector3(0.019, 0.004, -0.041),
    ]),
    22,
    0.009,
    8,
  ),
  metal(0xffffff, 0.42),
);

// Fit a static copy around the hanger. Keep the pearls, buttons and bows
// round while the fabric narrows at the waist and falls in longer folds.
type Sample = (typeof dresses)[number] | (typeof jackets)[number];
const samples = new Map<Sample, Group>();
function drape(id: Sample) {
  const cached = samples.get(id);
  if (cached) return cached.clone();
  const source = outfitModel(id),
    sample = new Group();
  const batches = new Map<Material, BufferGeometry[]>();
  const dress = catStyle(id);
  source.updateMatrixWorld();
  source.traverse((mesh) => {
    if (!(mesh instanceof Mesh)) return;
    if (mesh instanceof InstancedMesh) {
      sample.add(mesh.clone());
      return;
    }
    const bead = mesh.geometry instanceof SphereGeometry;
    const ornament = bead && mesh.position.z > 0.1;
    const geo: BufferGeometry = bead
      ? new SphereGeometry(1, 20, 14)
      : mesh.geometry.clone();
    geo.applyMatrix4(mesh.matrixWorld);
    const { position: p, uv } = geo.attributes;
    const center = mesh.matrixWorld.elements[13];
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        y = p.getY(i),
        z = p.getZ(i);
      const waist = Math.exp(-(((y - 0.714) / 0.238) ** 2));
      const width = dress ? 1.035 - 0.228 * waist : 1 - 0.062 * waist;
      const neckline = MathUtils.smoothstep(y, 1.06, 1.2);
      const scoop =
        (1 - MathUtils.smoothstep(Math.abs(x), 0.045, 0.36)) * 0.102;
      const height =
        (ornament ? center + (y - center) * 0.54 : y) +
        neckline * (0.036 - scoop * 0.84);
      p.setXYZ(i, x * width, height, z);
      if (id === "moonBoutique" && mesh.material.map?.isCanvasTexture)
        uv.setY(i, uv.getY(i) * 1.7);
    }
    geo.computeVertexNormals();
    if (!batches.has(mesh.material)) batches.set(mesh.material, []);
    batches.get(mesh.material)!.push(geo);
  });
  // Each fabric only needs one draw call, including in the street window.
  for (const [material, parts] of batches) {
    const mesh = new Mesh(mergeGeometries(parts), material);
    mesh.castShadow = mesh.receiveShadow = true;
    sample.add(mesh);
  }
  samples.set(id, sample);
  return sample.clone();
}

export function fashionRail(b: Bricks, parent: Group, side: number) {
  const selection: readonly Sample[] =
    side < 0
      ? dresses
      : side > 0
        ? jackets
        : [dresses[2], jackets[0], dresses[0]];
  const rail = b.at(0, side ? 2.295 : 2.08, 0.023);
  rail.at(0, 0, 0, 0, Math.PI / 2).post(brass, 0, 0, 0, 0.019, 2.21);
  for (const s of sides) {
    rail.disc(brass, s * 1.048, 0, -0.083, 0.037, 0.177);
    rail.dome(brass, s * 1.06, 0, 0, 0.041);
  }
  for (const [i, id] of selection.entries()) {
    const hanger = rail.at((i - 1) * (side ? 0.72 : 0.794), 0, 0);
    hanger.part(hook, brass, 0, 0, 0, 1, 1, 1);
    for (const s of sides) {
      const shoulder = hanger.at(s * 0.112, -0.203, 0, 0, -s * 0.4);
      shoulder.box(0xc18147, 0, 0, 0, 0.292, 0.057, 0.047);
      shoulder.box(0xf1ba74, 0, 0.014, 0.024, 0.288, 0.007, 0.004);
    }
    hanger.dome(brass, 0, -0.158, 0.012, 0.036, 0.027, 0.028);
    const mount = hanger.mount(parent);
    mount.name = "display-" + id;
    // Compress the depth on the hanger without deforming the wearable meshes.
    const piece = drape(id);
    piece.scale.set(side ? 0.42 : 0.46, side ? 1.052 : 0.78, 0.26);
    piece.position.set(0, -0.242 - 1.2 * piece.scale.y, 0.021);
    mount.add(piece);
  }
}
