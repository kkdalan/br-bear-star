import * as T from "three";
import type { SnackKind } from "./menu";
import { crumb } from "./finish";

type Solid = Exclude<SnackKind, "drink">;
// x of contact, bottom of the bite and half-width, all in food coordinates.
const bites: Record<Solid, [number, number, number][]> = {
  chicken: [
    [0.085, 0.187, 0.108],
    [-0.065, 0.106, 0.105],
    [0.164, 0.04, 0.135],
  ],
  onigiri: [
    [0, 0.162, 0.099],
    [-0.123, 0.058, 0.112],
    [0.105, 0.016, 0.134],
  ],
  donut: [
    [0, 0.148, 0.112],
    [0.143, 0.075, 0.109],
    [-0.148, 0.031, 0.124],
  ],
  taiyaki: [
    [0.012, 0.083, 0.096],
    [-0.123, 0.042, 0.086],
    [0.103, -0.009, 0.094],
  ],
  matcha: [
    [0.007, 0.067, 0.11],
    [-0.14, 0.012, 0.113],
    [0.142, -0.013, 0.135],
  ],
};
export function contact(kind: SnackKind, index: number) {
  return kind === "drink" ? 0 : bites[kind][index][0];
}
function edge(kind: Solid, n: number, x: number) {
  let limit = 1;
  for (let i = 0; i < n; i++) {
    const [cx, floor, r] = bites[kind][i];
    const d = Math.abs(x - cx) / r;
    // A rounded mouthful with smaller, irregular tooth impressions.
    const level =
      floor +
      r * (0.57 * d * d + 0.48 * d ** 6) +
      0.004 * Math.cos(x * 155 + i) +
      0.002 * Math.sin(x * 360);
    const blend = Math.max(0, 1 - Math.abs(level - limit) / 0.064);
    limit = Math.min(limit, level) - 0.016 * blend * blend;
  }
  return limit;
}
interface Vertex {
  p: T.Vector3;
  n: T.Vector3;
}
function clip(
  input: Vertex[],
  distance: (p: T.Vector3) => number,
  cuts?: T.Vector3[],
) {
  const result: Vertex[] = [];
  let a = input.at(-1)!;
  if (!a) return result;
  let da = distance(a.p);
  for (const b of input) {
    const db = distance(b.p);
    if (da < 0 !== db < 0) {
      const t = da / (da - db),
        p = a.p.clone().lerp(b.p, t);
      result.push({ p, n: a.n.clone().lerp(b.n, t) });
      cuts?.push(p);
    }
    if (db >= 0) result.push(b);
    a = b;
    da = db;
  }
  return result;
}
const step = 0.004;
const filling = {
  chicken: 0xffdbac,
  onigiri: 0xffedc6,
  taiyaki: 0xaa4930,
  donut: 0xffcd85,
  matcha: 0xb5c95a,
};
// Clip only intersecting triangles in narrow x strips. Close each cut with
// a strip spanning the actual front and back intersections of that layer.
function carve(mesh: T.Mesh, kind: Solid, count: number) {
  const matrix = mesh.matrixWorld,
    geo = mesh.geometry;
  geo.computeBoundingBox();
  const bounds = geo.boundingBox!.clone().applyMatrix4(matrix);
  const pos = geo.getAttribute("position"),
    normal = geo.getAttribute("normal");
  const below = (p: T.Vector3) => edge(kind, count, p.x) - p.y;
  if (mesh instanceof T.InstancedMesh) {
    const m = new T.Matrix4(),
      color = new T.Color(),
      p = new T.Vector3();
    let kept = 0;
    for (let i = 0; i < mesh.count; i++) {
      mesh.getMatrixAt(i, m);
      p.setFromMatrixPosition(m).applyMatrix4(matrix);
      if (below(p) < 0.003) continue;
      mesh.setMatrixAt(kept, m);
      if (mesh.instanceColor) {
        mesh.getColorAt(i, color);
        mesh.setColorAt(kept, color);
      }
      kept++;
    }
    mesh.count = kept;
    mesh.boundingSphere = null;
    return;
  }
  const size = bounds.getSize(new T.Vector3());
  if (Math.max(size.x, size.y) < 0.089) {
    mesh.visible = below(bounds.getCenter(new T.Vector3())) > 0;
    return;
  }
  const left = Math.floor(bounds.min.x / step),
    right = Math.ceil(bounds.max.x / step);
  const levels = Array.from({ length: right - left + 1 }, (_, i) =>
    edge(kind, count, (i + left) * step),
  );
  if (bounds.max.y < Math.min(...levels)) return;
  if (bounds.min.y > Math.max(...levels)) {
    mesh.visible = false;
    return;
  }
  const vertices: Vertex[] = [];
  for (let i = 0; i < pos.count; i++)
    vertices.push({
      p: new T.Vector3().fromBufferAttribute(pos, i).applyMatrix4(matrix),
      n: new T.Vector3().fromBufferAttribute(normal, i),
    });
  const xyz: number[] = [],
    norms: number[] = [],
    inside: number[] = [];
  const inverse = matrix.clone().invert();
  function emit(v: Vertex) {
    xyz.push(...v.p.clone().applyMatrix4(inverse).toArray());
    norms.push(...v.n.toArray());
  }
  const spans = levels.map(() => [Infinity, -Infinity]);
  const edgePoints = levels.map(() => [new T.Vector3(), new T.Vector3()]);
  for (let i = 0; i < (geo.index?.count ?? pos.count); i += 3) {
    const tri = [i, i + 1, i + 2].map((j) => vertices[geo.index?.getX(j) ?? j]);
    const low = Math.max(
      0,
      Math.floor(Math.min(...tri.map((v) => v.p.x)) / step) - left,
    );
    const high = Math.min(
      levels.length - 1,
      Math.ceil(Math.max(...tri.map((v) => v.p.x)) / step) - left,
    );
    const ys = levels.slice(low, high + 1);
    if (tri.every((v) => v.p.y <= Math.min(...ys))) {
      tri.forEach(emit);
      continue;
    }
    if (tri.every((v) => v.p.y > Math.max(...ys))) continue;
    for (let j = low; j < high; j++) {
      const x = (left + j) * step;
      const strip = clip(
        clip(tri, (p) => p.x - x),
        (p) => x + step - p.x,
      );
      const cuts: T.Vector3[] = [];
      const polygon = clip(
        strip,
        (p) =>
          T.MathUtils.lerp(levels[j], levels[j + 1], (p.x - x) / step) - p.y,
        cuts,
      );
      for (let k = 2; k < polygon.length; k++) {
        emit(polygon[0]);
        emit(polygon[k - 1]);
        emit(polygon[k]);
      }
      for (const p of cuts) {
        const index = Math.round(p.x / step) - left;
        const span = spans[index];
        if (p.z < span[0]) {
          span[0] = p.z;
          edgePoints[index][0].copy(p);
        }
        if (p.z > span[1]) {
          span[1] = p.z;
          edgePoints[index][1].copy(p);
        }
      }
    }
  }
  const shell = new T.BufferGeometry();
  shell.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
  shell.setAttribute("normal", new T.Float32BufferAttribute(norms, 3));
  mesh.geometry = shell;
  function surface(j: number, side: number) {
    const p = edgePoints[j][side].clone();
    inside.push(...p.applyMatrix4(inverse).toArray());
  }
  for (let j = 1; j < spans.length; j++) {
    if (!Number.isFinite(spans[j][0] + spans[j - 1][0])) continue;
    surface(j - 1, 0);
    surface(j - 1, 1);
    surface(j, 0);
    surface(j - 1, 1);
    surface(j, 1);
    surface(j, 0);
  }
  if (!inside.length) return;
  const cap = new T.BufferGeometry();
  cap.setAttribute("position", new T.Float32BufferAttribute(inside, 3));
  cap.computeVertexNormals();
  const cut = new T.Mesh(
    cap,
    crumb(
      kind === "matcha" && mesh.material instanceof T.MeshStandardMaterial
        ? mesh.material.color
        : filling[kind],
    ),
  );
  cut.name = "crumb-interior";
  cut.receiveShadow = true;
  mesh.add(cut);
}

const variants = new Map<string, T.Group>();
export function bitten(source: T.Group, kind: Solid, count: number) {
  const key = kind + count;
  let model = variants.get(key);
  if (!model) {
    model = source.clone();
    model.updateMatrixWorld(true);
    const parts: T.Mesh[] = [];
    model.traverse((node) => {
      if (node instanceof T.Mesh) parts.push(node);
    });
    for (const mesh of parts) carve(mesh, kind, count);
    variants.set(key, model);
  }
  return model.clone();
}
