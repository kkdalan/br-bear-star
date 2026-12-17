import * as T from "three";
import { group } from "../../core/shapes";
import { Bricks, pi, sides } from "../buildings/kit";
import { world } from "../regions";
import { passages } from "../regions/passages";
import type { Layer, Passage } from "../regions/types";
import { elevation } from "../archipelago/regions";
import {
  gold,
  teal,
  marble,
  star,
  ribbon,
  lightGem,
  lightTile,
  glowAt,
  shaft,
} from "./studio";
import { nodes, links } from "../regions/stars";
import { clouds } from "../regions/heaven/scene";
import { sequence } from "../archipelago/sites";

export function padPosition(p: Passage) {
  const r = world.get(p.from),
    { x, z } = p.entrance;
  return new T.Vector3(
    x + r.x,
    p.via === "dive" ? -0.66 : elevation(r, x, z),
    z + r.z,
  );
}
export function portals(scene: T.Scene, layer: Layer) {
  const pads = passages
    .filter((p) => world.get(p.from).layer === layer)
    .map((p) => {
      const r = world.get(p.from),
        center = padPosition(p);
      const frame = group(scene, center.x, center.y + 0.065, center.z);
      frame.name = "gate-" + p.from;
      const starlight = p.via === "starlight",
        back = p.via === "return";
      const accent =
        p.via === "dive" || layer === "underwater" ? 0x73faff : 0xffdb78;
      const base = new Bricks(),
        k = new Bricks();
      const rand = sequence(836);
      const disc = base.at(0, -0.06, 0);
      if (p.via !== "dive") {
        disc.post(teal, 0, -0.088, 0, 1.82, 0.223);
        disc.post(starlight ? 0x34536c : marble, 0, 0.036, 0, 1.66, 0.071);
      }
      ribbon(disc, gold, 1.72, 0.046, 0.076, 56);
      for (let j = 0; j < 16; j++) {
        const a = disc.at(0, 0, 0, (pi * j) / 8);
        a.part(lightGem, gold, 0, 0.083, 1.49, 0.073, 0.036, 0.124);
        if (j % 2 === 0) a.box(gold, 0, 0.085, 0.55, 0.076, 0.04, 1.05);
      }
      if (p.via === "cloud-stairs") {
        for (let j = 0; j < 8; j++) {
          const z = -j * 0.49 - 1.62;
          base.box(
            j % 2 ? marble : 0xffe3af,
            0,
            j * 0.47 + 0.36,
            z,
            3.59,
            0.53,
            0.51,
          );
          for (const side of sides)
            if (j % 2 === 1)
              clouds(base.at(side * 1.72, j * 0.47 - 0.09, z), rand, 0.86);
        }
        clouds(base.at(0, 3.78, -5.68), rand, 2.4);
        base.post(teal, 0, -0.47, 0, 1.78, 0.86);
      }
      base.finish(frame);
      const shine = group(frame);
      for (const d of [1.14, 1.29])
        ribbon(k, accent, d, 0.117, 0.051, 56, pi * 2, true);
      for (let j = 0; j < 6; j++) {
        const a = k.at(0, 0.132, 0, (j * pi) / 3);
        a.part(lightGem, accent, 0, 0, 0.61, 0.1, 0.029, 0.58);
      }
      if (starlight) {
        // This constellation is anchored to the meadow, so it can be seen while ascending.
        const stars = nodes.map(({ x, z }) => [
          x * 0.82,
          32 + (nodes[0].z - z) * 0.31,
          (z - nodes[0].z) * 0.48,
        ]);
        for (const [i, [x, y, z]] of stars.entries()) {
          star(k, x, y, z, i === 0 ? 1.8 : 0.69);
          glowAt(shine, x, y, z, accent, 4);
        }
        for (const [i, j] of links) {
          const a = new T.Vector3(...stars[i]),
            b = new T.Vector3(...stars[j]);
          const line = group(shine);
          line.position.copy(a).lerp(b, 0.5);

          line.quaternion.setFromUnitVectors(
            new T.Vector3(0, 0, 1),
            b.clone().sub(a).normalize(),
          );
          const l = new Bricks();
          l.part(lightTile, 0xffcc74, 0, 0, 0, 0.055, 0.055, a.distanceTo(b));
          l.finish(line);
        }
        shaft(shine, 0, 16, 0, 32, 1.52, 0xffd47c, 0.176);
        const ray = new T.Mesh(
          new T.CylinderGeometry(0.042, 0.079, 32, 8),
          new T.MeshBasicMaterial({
            color: 0xffe98b,
            transparent: true,
            opacity: 0.75,
            depthWrite: false,
          }),
        );
        ray.position.y = 16;
        shine.add(ray);
        const spot = new T.PointLight(0xffca69, 11, 6);
        spot.position.y = 1.6;
        shine.add(spot);
      } else {
        shaft(shine, 0, 2.28, 0, 5, 1.29, accent, back ? 0.039 : 0.078);
        if (back) {
          const arrow = k.at(0, 2.33, 0, 0, layer === "underwater" ? pi : 0, 0);
          arrow.part(lightTile, accent, 0, 0.37, 0, 0.145, 0.96, 0.15);
          for (const s of sides)
            arrow
              .at(s * 0.242, 0.21, 0, 0, (-s * pi) / 4)
              .part(lightTile, accent, 0, 0, 0, 0.15, 0.77, 0.145);
        } else star(k, 0, 1.32, 0, 0.44, accent);
      }
      k.finish(shine);
      const halo = glowAt(shine, 0, 0.28, 0, accent, 4.4);
      const sparkles = Array.from({ length: 21 }, (_, i) => {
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
