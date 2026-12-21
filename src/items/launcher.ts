import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { group, shape } from "../core/shapes";
import { metal } from "./materials";

// The shared hand pivot is below the casing. Local -X points downrange.
export function launcher(p: T.Group, paint: T.MeshStandardMaterial) {
  const steel = metal(0x68777a, 0.73),
    frame = metal(0x273536, 0.59),
    lip = metal(0x93aaa5, 0.72);
  const dark = new T.MeshStandardMaterial({ color: 0x070d10, roughness: 0.88 });
  const body = group(p, 0, 0.33, 0);
  const panel = (
    mat: T.Material,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    r = 0.008,
  ) => shape(body, new RoundedBoxGeometry(w, h, d, 1, r), mat, x, y, z);
  const grain = paint.onBeforeCompile;
  paint.onBeforeCompile = (shader, r) => {
    grain(shader, r);
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <roughnessmap_fragment>",
      `
   float wear = smoothstep(.29,.46,grit.x*.5+flecks*.78);
   diffuseColor.rgb=mix(diffuseColor.rgb*(1.+flecks*.43),vec3(.36,.40,.39),wear*.72);
   #include <roughnessmap_fragment>
   roughnessFactor=clamp(roughnessFactor+.12+grit.y*.22-wear*.16,.18,.8);
   `,
    );
  };
  paint.customProgramCacheKey = () => "launcher-enamel";
  panel(paint, -0.5, 0, 0, 1.32, 0.532, 0.532, 0.043);
  panel(frame, -0.1, -0.253, 0, 0.62, 0.09, 0.24, 0.018);
  // A bevelled faceplate with four open bores and recessed, shadowed liners.
  const plate = new T.Shape(),
    a = 0.274,
    b = 0.217;
  plate.moveTo(-b, -a);
  plate.lineTo(b, -a);
  plate.quadraticCurveTo(a, -a, a, -b);
  plate.lineTo(a, b);
  plate.quadraticCurveTo(a, a, b, a);
  plate.lineTo(-b, a);
  plate.quadraticCurveTo(-a, a, -a, b);
  plate.lineTo(-a, -b);
  plate.quadraticCurveTo(-a, -a, -b, -a);
  const liner = new T.CylinderGeometry(0.11, 0.11, 0.17, 40, 1, true);
  dark.side = T.DoubleSide;
  const rim = new T.TorusGeometry(0.114, 0.007, 8, 40);
  const tube = new T.CylinderGeometry(0.118, 0.118, 0.59, 32);
  const collar = new T.CylinderGeometry(0.126, 0.126, 0.042, 32);
  for (const y of [-0.129, 0.129])
    for (const z of [-0.129, 0.129]) {
      const cut = new T.Path();
      cut.absarc(z, y, 0.112, 0, Math.PI * 2, true);
      plate.holes.push(cut);
      shape(body, liner, dark, -1.244, y, z).rotation.z = Math.PI / 2;
      shape(body, rim, lip, -1.332, y, z).rotation.y = Math.PI / 2;
      shape(body, tube, steel, 0.43, y, z).rotation.z = Math.PI / 2;
      for (const x of [0.23, 0.63, 0.719])
        shape(body, collar, frame, x, y, z).rotation.z = Math.PI / 2;
      shape(
        body,
        new T.CircleGeometry(0.095, 32),
        dark,
        0.741,
        y,
        z,
      ).rotation.y = Math.PI / 2;
    }
  panel(dark, -1.16, 0, 0, 0.014, 0.514, 0.514);
  const face = new T.ExtrudeGeometry(plate, {
    depth: 0.158,
    bevelSegments: 3,
    bevelThickness: 0.006,
    bevelSize: 0.005,
    curveSegments: 18,
  });
  shape(body, face, paint, -1.168).rotation.y = -Math.PI / 2;
  for (const x of [-1.118, 0.122]) {
    panel(frame, x, 0, 0, 0.082, 0.551, 0.551, 0.025);
    panel(steel, x - 0.02, 0, 0, 0.012, 0.554, 0.554, 0.006);
  }
  const bolt = new T.CylinderGeometry(0.016, 0.016, 0.015, 6);
  for (const side of [-1, 1]) {
    const z = 0.268 * side;
    panel(frame, -0.313, 0, z, 0.677, 0.233, 0.026, 0.012);
    panel(paint, -0.305, 0, z * 1.05, 0.596, 0.193, 0.014);
    for (const x of [-0.57, -0.04])
      for (const y of [-0.069, 0.069])
        shape(body, bolt, lip, x, y, 0.292 * side).rotation.x = Math.PI / 2;
    for (let i = 0; i < 6; i++)
      panel(
        dark,
        -0.48 + i * 0.065,
        0,
        0.29 * side,
        0.032,
        0.11,
        0.009,
        0.004,
      ).rotation.z = -0.32;
    for (const y of [-0.181, 0.181])
      panel(steel, -0.505, y, z, 1.04, 0.013, 0.009, 0.003);
    for (let i = 0; i < 3; i++)
      panel(
        metalGold,
        -0.967 + i * 0.067,
        0,
        z,
        0.033,
        0.197,
        0.009,
        0.002,
      ).rotation.z = -0.36;
  }
  panel(frame, -0.22, 0.274, 0, 0.42, 0.041, 0.124);
  for (let i = 0; i < 7; i++)
    panel(steel, -0.393 + i * 0.057, 0.302, 0, 0.031, 0.025, 0.117, 0.004);
  panel(frame, -0.84, 0.282, 0, 0.055, 0.048, 0.069);
  panel(metalGold, -0.814, 0.292, 0, 0.008, 0.015, 0.029, 0.003);
  // Keep the projectile inside the tube until the firing animation releases it.
  const round = group(body, -1.215, 0.129, 0.129);
  round.name = "loaded";
  group(round, -0.12, 0, 0).name = "muzzle";
  shape(round, new T.ConeGeometry(0.087, 0.21, 24), frame, 0.105).rotation.z =
    Math.PI / 2;
  shape(
    round,
    new T.CylinderGeometry(0.087, 0.087, 0.52, 24),
    steel,
    0.47,
  ).rotation.z = Math.PI / 2;
  for (const x of [0.24, 0.65])
    shape(
      round,
      new T.CylinderGeometry(0.089, 0.089, 0.032, 24),
      metalGold,
      x,
    ).rotation.z = Math.PI / 2;
}
const metalGold = metal(0xc99139, 0.38);
