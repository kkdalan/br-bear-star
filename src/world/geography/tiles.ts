import * as T from "three";
import { terrainMaterial, grassField } from "../botany/turf";
import { coastAt } from "./field";
import { rockCoast } from "./bathymetry";
import { seaLevel } from "../regions/lagoon/basin";
import { shoreAt } from "./seaMarks";
import { surfaceHeight, snowCover } from "./relief";
import { bounds, roads, landmass, centres, seaRoutes } from "./plan";
import { pathData, regions, home, crown } from "../archipelago/regions";
import { groundTexture } from "../archipelago/terrain";
import { focus } from "../../render/weather";

const side = 64;
function tint(x: number, z: number) {
  const d = coastAt(x, z),
    h = surfaceHeight(x, z),
    land = landmass(x, z);
  const streak =
    Math.sin(x * 0.073 + z * 0.034) +
    Math.sin(z * 0.29 - x * 0.15) * 0.38 +
    0.28 * Math.sin(0.74 * x - 0.43 * z);
  const broad = Math.sin(0.032 * x) * Math.cos(0.05 * z);
  const s = snowCover(x, z, h),
    l = T.MathUtils.smoothstep(6 - d + streak, 1, 5);
  const cool = T.MathUtils.smoothstep(-z, 56, 281);
  const v = streak * 9 + broad * 12;
  const cliff = T.MathUtils.smoothstep(h + v * 0.11, 21, 35);
  const beach = Math.max(
    l,
    1 -
      T.MathUtils.smoothstep(
        Math.hypot(x - centres.shoals[0], z - centres.shoals[1]),
        57,
        68,
      ),
    1 -
      T.MathUtils.smoothstep(
        Math.hypot(x - centres.lagoon[0], z - centres.lagoon[1]),
        21,
        35,
      ),
  );
  const mix = (a: number, b: number, c: number, i: number) =>
    T.MathUtils.lerp(
      T.MathUtils.lerp(T.MathUtils.lerp(a, b, cliff), c, beach),
      i,
      s,
    );
  if (land === "ember") return [111 + v, 87 + v * 0.7, 71 + v * 0.5];
  const dry = 1 - T.MathUtils.smoothstep(Math.hypot(x + 130, z + 12), 20, 110);
  return [
    mix(133 + v - 42 * cool + 26 * dry, 139, 230, 216),
    mix(164 + v - 26 * cool + 10 * dry, 133, 207, 234),
    mix(86 + v * 0.6 + 11 * cool, 121, 156, 247),
  ];
}
function pigments(
  x: number,
  z: number,
  n: number,
  village: HTMLCanvasElement,
  palace: HTMLCanvasElement,
) {
  const tile = document.createElement("canvas");
  tile.width = tile.height = n;
  const c = tile.getContext("2d")!,
    base = document.createElement("canvas");
  base.width = base.height = side + 3;
  const paint = base.getContext("2d")!,
    wash = paint.createImageData(side + 3, side + 3);
  for (let j = -1, k = 0; j <= side + 1; j++)
    for (let i = -1; i <= side + 1; i++) {
      const [r, g, b] = tint(x + i, z + j);
      wash.data[k++] = r;
      wash.data[k++] = g;
      wash.data[k++] = b;
      wash.data[k++] = 255;
    }
  paint.putImageData(wash, 0, 0);
  c.drawImage(base, 1.5, 1.5, side, side, 0, 0, n, n);
  c.scale(n / side, n / side);
  c.translate(-x, -z);
  function stamp(
    cx: number,
    cz: number,
    extent: number,
    image: HTMLCanvasElement,
  ) {
    c.save();
    c.beginPath();
    c.arc(cx, cz, extent, 0, Math.PI * 2);
    c.clip();
    c.drawImage(image, cx - extent, cz - extent, extent * 2, extent * 2);
    c.restore();
  }
  const sea = landmass(x + 32, z + 32);
  const road = new Path2D();
  for (const path of roads) {
    road.moveTo(...path[0]);
    for (const p of path.slice(1)) road.lineTo(...p);
  }
  c.lineCap = c.lineJoin = "round";
  function draw(p: Path2D, edge: string, fill: string) {
    for (const [w, col] of [
      [3.56, edge + "6b"],
      [3.24, edge],
      [2.87, fill],
    ] as const) {
      c.lineWidth = w;
      c.strokeStyle = col;
      c.stroke(p);
    }
  }
  draw(
    road,
    ...((sea === "frost"
      ? ["#97b2bf", "#c7dbdc"]
      : sea === "ember"
        ? ["#85634c", "#b18664"]
        : ["#b89d6a", "#dfc699"]) as [string, string]),
  );
  for (const r of regions) {
    if (
      r.x + r.r < x ||
      r.z + r.r < z ||
      r.x - r.r > x + side ||
      r.z - r.r > z + side
    )
      continue;
    if (r === home || r === crown) {
      stamp(r.x, r.z, r.r, r === home ? village : palace);
      continue;
    }
    c.save();
    c.translate(r.x, r.z);
    draw(new Path2D(pathData(r)), ...(r.trailColors ?? ["#b89d6a", "#dfc699"]));
    c.restore();
  }
  // The hard-packed wharf apron also keeps the grass mask off the deck.
  for (const { from, to } of seaRoutes)
    for (const port of [from, to]) {
      const [a, b] = port.at;
      if (a < x - 10 || a > x + side + 10 || b < z - 10 || b > z + side + 10)
        continue;
      const path = new Path2D();
      path.moveTo(a, b);
      path.lineTo((a + port.sea[0]) * 0.5, (b + port.sea[1]) * 0.5);
      c.lineWidth = 6.3;
      c.strokeStyle =
        sea === "ember" ? "#a07b61" : sea === "frost" ? "#dbd6c7" : "#d9bc89";
      c.stroke(path);
    }
  return tile;
}
export function terrainTiles(scene: T.Scene, village: HTMLCanvasElement) {
  const hits: T.Mesh[] = [];
  const town = groundTexture(crown);
  // A border of extra pixels is not required. Every patch uses the same
  // world-space samples, texture frequency and normals on its shared edges.
  for (let z = bounds.north; z < bounds.south; z += side)
    for (let x = bounds.west; x < bounds.east; x += side) {
      const active = Array.from({ length: 9 }, (_, i) => z + i * 8).some(
        (v) => {
          for (let i = 0; i <= 64; i += 8)
            if (shoreAt(x + i, v) > -11) return true;
          return false;
        },
      );
      if (!active) continue;
      const geom = new T.PlaneGeometry(side, side, side, side);
      const p = geom.attributes.position,
        normal = geom.attributes.normal;
      const n = new T.Vector3();
      let coast: Float32Array | undefined;
      for (let i = 0; i < p.count; i++) {
        const u = x + side / 2 + p.getX(i),
          v = z + side / 2 - p.getY(i);
        const height = surfaceHeight(u, v);
        p.setXYZ(i, u, -v, height);
        const d = coastAt(u, v);
        if (height > seaLevel - 1.5 && (d < 15 || height < -0.05)) {
          const stone =
            d < -2
              ? 0
              : rockCoast(u, v) * (1 - T.MathUtils.smoothstep(d, 6, 15));
          const sand =
            (1 - stone) *
            (1 - T.MathUtils.smoothstep(height, seaLevel + 0.4, 0));
          if (sand || stone) {
            coast ??= new Float32Array(p.count * 2);
            coast[2 * i] = sand;
            coast[2 * i + 1] = stone;
          }
        }
        n.set(
          surfaceHeight(u - 1, v) - surfaceHeight(u + 1, v),
          surfaceHeight(u, v + 1) - surfaceHeight(u, v - 1),
          2,
        ).normalize();
        normal.setXYZ(i, n.x, n.y, n.z);
      }
      if (coast) geom.setAttribute("coast", new T.BufferAttribute(coast, 2));
      const cx = x + side / 2,
        cz = z + side / 2;
      const central = cx === 0 && cz === 0;
      const painted = pigments(
        x,
        z,
        central
          ? 2048
          : regions.some((r) => Math.hypot(cx - r.x, cz - r.z) < 57)
            ? 512
            : 256,
        village,
        town.image,
      );
      const tex = new T.CanvasTexture(painted);
      tex.colorSpace = T.SRGBColorSpace;
      tex.anisotropy = 4;
      const biome = landmass(cx, cz);
      const mesh = new T.Mesh(
        geom,
        terrainMaterial(
          tex,
          biome === "ember" ? "lava" : biome === "frost" ? "snow" : "green",
          !!coast,
        ),
      );
      mesh.receiveShadow = true;
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.y = 0.002;
      mesh.name = "terrain-" + x + "-" + z;
      scene.add(mesh);
      hits.push(mesh);
      const tend =
        biome === "main"
          ? grassField(
              scene,
              painted,
              cx,
              cz,
              side / 2,
              (a, b) => surfaceHeight(cx + a, cz + b),
              true,
            )
          : undefined;
      mesh.userData.tend = () => {
        mesh.visible =
          Math.hypot(cx - focus.value.x, cz - focus.value.z) < 305 ||
          focus.value.y > 64;
        tend?.();
      };
    }
  town.dispose();
  return hits;
}
