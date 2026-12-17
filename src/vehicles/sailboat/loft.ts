import * as T from "three";

export type XYZ = [number, number, number];
export const v = (p: XYZ) => new T.Vector3(...p);
export const tau = Math.PI * 2;
export const mix = T.MathUtils.lerp;

// Combine parts by finish, keeping the normals, UVs and colours of each piece.
// The hull is lofted over frames, with the longitudinal grain in the U axis.
export class Pieces {
  private vertices: number[] = [];
  private normals: number[] = [];
  private colors: number[] = [];
  private uv: number[] = [];
  private indices: number[] = [];
  add(g: T.BufferGeometry, tint: number) {
    const c = new T.Color(tint),
      start = this.vertices.length / 3;
    const { position, normal, uv } = g.attributes;
    for (let i = 0; i < position.count; i++) {
      this.vertices.push(position.getX(i), position.getY(i), position.getZ(i));
      this.normals.push(normal.getX(i), normal.getY(i), normal.getZ(i));
      this.uv.push(uv.getX(i), uv.getY(i));
      this.colors.push(c.r, c.g, c.b);
    }
    const index = g.index;
    for (let i = 0; i < (index ? index.count : position.count); i++)
      this.indices.push(start + (index ? index.getX(i) : i));
    g.dispose();
  }
  panel(
    rows: number,
    cols: number,
    tint: number,
    point: (u: number, w: number) => XYZ,
    grain = 1,
    offset = 0,
  ) {
    const g = new T.PlaneGeometry(1, 1, rows, cols);
    const { position: p, uv } = g.attributes;
    for (let i = 0; i < p.count; i++) {
      const u = uv.getX(i),
        w = uv.getY(i);
      p.setXYZ(i, ...point(u, w));
      uv.setXY(i, u * grain + offset, w);
    }
    g.computeVertexNormals();
    this.add(g, tint);
  }
  rod(a: XYZ, b: XYZ, r: number, tint: number, rTop = r) {
    const p = v(a),
      d = v(b).sub(p);
    const g = new T.CylinderGeometry(rTop, r, d.length(), r > 0.05 ? 16 : 8);
    g.applyQuaternion(
      new T.Quaternion().setFromUnitVectors(
        new T.Vector3(0, 1, 0),
        d.normalize(),
      ),
    );
    g.translate(...p.lerp(v(b), 0.5).toArray());
    this.add(g, tint);
  }
  tube(points: XYZ[], r: number, tint: number, steps = points.length * 2) {
    const path = new T.CatmullRomCurve3(points.map(v));
    this.add(
      new T.TubeGeometry(path, steps, r, r > 0.04 ? 10 : 6, false),
      tint,
    );
  }
  ellipsoid(center: XYZ, r: XYZ, tint: number) {
    this.add(
      new T.SphereGeometry(1, 14, 10).scale(...r).translate(...center),
      tint,
    );
  }
  finish(root: T.Group, material: T.Material, name: string) {
    const g = new T.BufferGeometry();
    for (const [key, a, n] of [
      ["position", this.vertices, 3],
      ["normal", this.normals, 3],
      ["color", this.colors, 3],
      ["uv", this.uv, 2],
    ] as const)
      g.setAttribute(key, new T.Float32BufferAttribute(a, n));
    g.setIndex(this.indices);
    const mesh = new T.Mesh(g, material);
    mesh.name = name;
    mesh.castShadow = mesh.receiveShadow = true;
    root.add(mesh);
  }
}

// Low contrast longitudinal grain and fine linen fibres. Periodic knots and
// threads are baked once, without a texture request or a per-fragment loop.
export function weave(wood: boolean) {
  const w = 1024,
    h = wood ? 128 : 768;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const c = canvas.getContext("2d")!,
    tex = c.createImageData(w, h);
  let k = 337;
  const rand = () => (k = (k * 16807) % 2147483647) / 2147483647;
  const fibres = Float32Array.from({ length: h }, () => rand());
  for (let j = 0, i = 0; j < h; j++)
    for (let a = 0; a < w; a++) {
      const u = a / w,
        f = j / h;
      const dx = 1.5 * Math.sin((u - 0.3) * Math.PI),
        dy = (f - 0.43) * 0.32;
      const knot = Math.exp(-100 * (dx * dx + dy * dy));
      const t =
        129 * f +
        1.9 * Math.sin(3 * tau * u + f * 3) +
        0.5 * Math.sin(7 * tau * u + f * 18) +
        dy * knot * 156;
      let ink = wood
        ? 236 +
          8 * Math.sin(t * 0.37) +
          7 * Math.sin(t * 0.91) +
          14 * (fibres[Math.floor(t + h) % h] - 0.5) +
          9 * Math.sin(3 * t) -
          knot * 29 +
          10 * (rand() - 0.5)
        : 241 +
          6 * Math.cos(a * 2.09) +
          5 * Math.sin(j * 2.09) +
          10 * (rand() - 0.5);
      if (!wood) {
        const seam = Math.abs((j % 96) - 48);
        if (seam < 3) ink -= seam < 1 ? 49 : 19;
        if (seam === 5 && a % 9 < 5) ink -= 35;
        if (a < 11 || a > w - 12 || j < 8 || j > h - 9) ink -= 19;
      }
      tex.data[i++] = ink;
      tex.data[i++] = ink;
      tex.data[i++] = ink;
      tex.data[i++] = 255;
    }
  c.putImageData(tex, 0, 0);
  const m = new T.CanvasTexture(canvas);
  m.colorSpace = T.SRGBColorSpace;
  m.wrapS = m.wrapT = T.RepeatWrapping;
  m.anisotropy = 8;
  return m;
}
