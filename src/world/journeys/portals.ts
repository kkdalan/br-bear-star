import * as T from "three";
import { group } from "../../core/shapes";
import { Bricks, pi, sides } from "../buildings/kit";
import { world } from "../regions";
import { passages } from "../regions/passages";
import type { Layer } from "../regions/types";
import { elevation } from "../archipelago/regions";
import {
  gold,
  teal,
  marble,
  star,
  ribbon,
  gem,
  lightGem,
  lightTile,
  glowAt,
  shaft,
} from "./studio";
import { bankHeight, trail } from "../regions/heaven/route";
import { clouds } from "../regions/heaven/scene";
import { sequence } from "../archipelago/sites";
import { padPosition } from "./landing";

export function portals(scene: T.Scene, layer: Layer, hits: T.Mesh[]) {
  const pads = passages
    .filter((p) => world.get(p.from).layer === layer)
    .map((p) => {
      const center = padPosition(p);
      const frame = group(scene, center.x, center.y + 0.065, center.z);
      frame.name = "gate-" + p.from;
      const starlight = p.via === "starlight",
        back = p.via === "return";
      const accent =
        p.via === "dive" || layer === "underwater" ? 0x73faff : 0xffdb78;
      const base = new Bricks(),
        k = new Bricks();
      const rand = sequence(836);
      if (p.via === "cloud-stairs") {
        // The first metres are on the pine hillside. Let the player walk
        // back out of the cloud until their paws reach the upper threshold.
        const hill = world.get(p.from);
        const height = (x: number, z: number) =>
          elevation(hill, x, z) + bankHeight(x, z) - center.y;
        const run = trail.approachStart - trail.approachEnd;
        const ramp = new T.PlaneGeometry(1, 1, 18, 48);
        const points = ramp.attributes.position;
        for (let i = 0; i < points.count; i++) {
          const dx = points.getX(i) * 5.4,
            dz = run / 2 - points.getY(i) * (run + 2.6);
          points.setXYZ(
            i,
            dx,
            height(trail.approachX + dx, trail.approachEnd + dz),
            dz,
          );
        }
        const pick = new T.Mesh(
          ramp,
          new T.MeshBasicMaterial({ visible: false, side: T.DoubleSide }),
        );
        frame.add(pick);
        hits.push(pick);
        for (let i = 0; i <= 22; i++) {
          const dz = run - i * 0.53,
            y = height(trail.approachX, trail.approachEnd + dz);
          clouds(base.at(0, y - 0.91, dz), rand, 1.54);
          for (const side of sides)
            clouds(
              base.at(side * (1.45 + 0.35 * rand()), y - 0.73, dz),
              rand,
              1.28,
            );
        }
        for (let i = 0; i < 6; i++)
          clouds(base.at(0, 4.6 + i * 0.46, -1.2 - i * 0.61), rand, 2.18);
        base.finish(frame);
        return () => {};
      }
      const disc = base.at(0, -0.06, 0);
      if (p.via !== "dive") {
        disc.post(teal, 0, -0.088, 0, 1.82, 0.223);
        disc.post(starlight ? 0x34536c : marble, 0, 0.036, 0, 1.66, 0.071);
      }
      ribbon(disc, gold, 1.72, 0.046, 0.076, 56);
      for (let j = 0; j < 16; j++) {
        const a = disc.at(0, 0, 0, (pi * j) / 8);
        a.part(
          layer === "underwater" ? gem : lightGem,
          gold,
          0,
          0.083,
          1.49,
          0.073,
          0.036,
          0.124,
        );
        if (j % 2 === 0) a.box(gold, 0, 0.085, 0.55, 0.076, 0.04, 1.05);
      }
      base.finish(frame);
      if (layer === "underwater") {
        // The brass return compass is lit only by the surrounding water.
        return () => {};
      }
      const shine = group(frame);
      for (const d of [1.14, 1.29])
        ribbon(k, accent, d, 0.117, 0.051, 56, pi * 2, true);
      for (let j = 0; j < 6; j++) {
        const a = k.at(0, 0.132, 0, (j * pi) / 3);
        a.part(lightGem, accent, 0, 0, 0.61, 0.1, 0.029, 0.58);
      }
      if (starlight) {
        // The beam continues above the climb. Its tip fades into the night.
        const height = 86;
        const veil = new T.Mesh(
          new T.CylinderGeometry(0.56, 1.62, height, 32, 1, true),
          new T.ShaderMaterial({
            transparent: true,
            depthWrite: false,
            blending: T.AdditiveBlending,
            vertexShader: `
              varying vec2 radial, eye;
              varying float h;
              void main(){
                vec4 p = modelMatrix * vec4(position, 1.);
                radial = p.xz - modelMatrix[3].xz;
                eye = cameraPosition.xz - modelMatrix[3].xz;
                h = uv.y;
                gl_Position = projectionMatrix * viewMatrix * p;
              }
            `,
            fragmentShader: `
              varying vec2 radial, eye;
              varying float h;
              void main(){
                vec2 n = normalize(radial), v = eye / max(length(eye), .001);
                float x = abs(n.x*v.y - n.y*v.x);
                float light = .10*exp(-3.7*x*x)+.14*exp(-51.*x*x);
                light *= (1.-smoothstep(.36,1.,h))*(1.-smoothstep(.84,1.,x));
                gl_FragColor = vec4(1.,.66,.24,light);
              }
            `,
          }),
        );
        veil.position.y = height / 2;
        shine.add(veil);
        const ray = new T.Mesh(
          new T.CylinderGeometry(0, 0.079, height, 12, 1, true),
          new T.MeshBasicMaterial({
            color: 0xffe98b,
            transparent: true,
            opacity: 0.75,
            depthWrite: false,
          }),
        );
        ray.name = "starlight-beam";
        ray.position.y = height / 2;
        shine.add(ray);
        const spot = new T.PointLight(0xffca69, 11, 6);
        spot.position.y = 1.6;
        shine.add(spot);
      } else {
        shaft(shine, 0, 2.28, 0, 5, 1.29, accent, back ? 0.039 : 0.078);
        if (back) {
          const arrow = k.at(0, 2.33, 0, 0, 0, 0);
          arrow.part(lightTile, accent, 0, 0.37, 0, 0.145, 0.96, 0.15);
          for (const s of sides)
            arrow
              .at(s * 0.242, 0.21, 0, 0, (-s * pi) / 4)
              .part(lightTile, accent, 0, 0, 0, 0.15, 0.77, 0.145);
        } else star(k, 0, 1.32, 0, 0.44, accent);
      }
      k.finish(shine);
      const halo = glowAt(shine, 0, 0.28, 0, accent, 4.4);
      const sparkles = Array.from({ length: 21 }, () => {
        const t = new T.Sprite(halo.material);
        shine.add(t);
        return t;
      });
      return (time: number, minutes: number) => {
        shine.visible = !starlight || minutes < 360;
        if (!shine.visible) return;
        halo.material.opacity = 0.74 + 0.19 * Math.sin(time * 2.6);
        sparkles.forEach((s, i) => {
          const a = time * 0.68 + i * 2.4,
            u = (i / 21 + time * 0.28) % 1;
          s.scale.setScalar(0.47 * Math.sin(u * pi));
          s.position.set(Math.sin(a) * 1.1, 0.2 + u * 3.7, Math.cos(a) * 1.1);
        });
      };
    });
  return (t: number, m: number) => {
    for (const animate of pads) animate(t, m);
  };
}
