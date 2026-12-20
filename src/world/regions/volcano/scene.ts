import * as T from "three";
import { cone } from "./index";
import { pi } from "../../buildings/kit";
import { studio, stone, glowAt, drift } from "../../journeys/studio";
import type { Region } from "../types";
import { magma, mountain, smoke, ignite, type Flame } from "./heat";

export function caldera(scene: T.Scene, r: Region) {
  const {
    root,
    parts: b,
    rand,
    height,
    landmark,
    ticks,
    finish,
  } = studio(scene, r, 1437);
  const fires: Flame[] = [];
  const width = cone.radius / 12.12,
    rise = cone.rise / 16.92;
  landmark(
    "basalt-caldera",
    0,
    cone.z,
    cone.radius,
    cone.rise + 4,
    (_, frame) => {
      frame.scale.set(width, rise, width);
      frame.add(mountain());
      ticks.push(smoke(frame, rand));
      glowAt(frame, 0, 15.8, 0, 0xff6411, 13, 0.98);
      const vent = new T.Group();
      vent.position.y = 14.8;
      frame.add(vent);
      ticks.push(drift(vent, rand, 192, 3.6, 8, 2.9, 0xff812d, 0.32, true));
      for (let j = 0; j < 72; j++) {
        const a = j * 2.41,
          d = rand() * 2.55;
        fires.push([
          Math.sin(a) * d * width,
          height(0, cone.z) + 15.2 * rise,
          Math.cos(a) * d * width + cone.z,
          1.6 + rand() * 1.6,
          1.2 + rand() * 4.2,
        ]);
      }
    },
  );
  const pool = magma(true);
  for (const { x, z, r: radius } of r.blockers!.slice(1, 5)) {
    const geo = new T.CircleGeometry(radius, 65);
    geo.rotateX(-pi / 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const a = (i * pi * 2) / 65;
      const d = 0.91 + 0.063 * Math.sin(5 * a) + 0.07 * Math.sin(a * 7);
      const u = pos.getX(i) * d,
        v = pos.getZ(i) * d;
      pos.setXYZ(i, u, height(x + u, z + v) + 0.097, v);
    }
    const vent = new T.Mesh(geo, pool);
    vent.position.set(x, 0, z);
    root.add(vent);
    for (let j = 0; j < 31; j++) {
      const a = j * 2.4,
        d = radius * (0.84 + rand() * 0.19),
        u = x + Math.sin(a) * d,
        v = z + Math.cos(a) * d;
      b.at(u, height(u, v), v, a).part(
        stone,
        0x41343b,
        0,
        0.067,
        0,
        0.34 + rand() * 0.43,
        rand() * 0.62 + 0.24,
        0.45,
      );
      fires.push([u, height(u, v), v, 1.26, 0.65 + rand() * 1.86]);
    }
    glowAt(root, x, height(x, z) + 0.37, z, 0xff5211, 7, 0.65);
  }
  // A nearly continuous inner fire front decays to isolated grass fires,
  // leaving only dry rubble and sand around the outer shore.
  for (let i = 0; i < 226; i++) {
    const a = rand() * 2 * pi;
    const d = cone.radius - 1 + Math.pow(rand(), 1.47) * 13;
    const x = Math.sin(a) * d,
      z = Math.cos(a) * d + cone.z;
    const size =
      (1 - T.MathUtils.smoothstep(d, 28, 40)) * (0.77 + rand() * 2.42);
    for (let j = 0; j < 5; j++) {
      const u = x + (rand() - 0.5) * 3.32,
        v = z + (rand() - 0.5) * 2.63;
      fires.push([
        u,
        height(u, v),
        v,
        (1.2 + rand()) * Math.sqrt(size),
        size * (0.62 + 0.81 * rand()),
      ]);
    }
  }
  ignite(root, fires);
  for (let j = 0; j < 1400; j++) {
    const a = rand() * pi * 2,
      d = cone.radius + rand() * (r.r - cone.radius);
    const x = d * Math.sin(a),
      z = d * Math.cos(a);
    const size =
      d > r.r - 2 ? 0.39 + rand() * 0.96 : 0.064 + Math.pow(rand(), 5) * 0.46;
    b.at(x, height(x, z) - size * 0.15, z, a, rand() * 0.46).part(
      stone,
      [0x493d38, 0x67534a, 0x372d32, 0x705745][j % 4],
      0,
      0,
      0,
      size,
      size * (0.66 + rand()),
      size * (0.58 + rand() * 0.67),
    );
  }
  ticks.push(drift(root, rand, 814, 36, 26, 1.77, 0xff7812, 0.175, true));
  const light = new T.PointLight(0xff6819, 53, 16);
  root.add(light);
  ticks.push((t) => {
    light.position.set(Math.sin(t * 0.4) * 2, height(0, 24) + 2.4, 24);
    light.intensity = 49 + 6 * Math.cos(t * 3.5) + 4 * Math.sin(t * 9);
  });
  return finish();
}
