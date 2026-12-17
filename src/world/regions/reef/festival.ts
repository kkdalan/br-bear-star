import * as T from "three";
import { focus } from "../../../render/weather";
import { Bricks, pi, lantern } from "../../buildings/kit";
import { crossSection, streets, gates } from "./streets";
import { inlet, seafloor } from "./profile";

const colours = [0xffaa55, 0xffca7c, 0xff8163, 0xff9e6e];
const stone = 0x705956;

// One draw for the fine braided wire; lantern filaments and their bloom
// share instanced buffers. Only the nearest lights shade moving characters.
export function festival(root: T.Group) {
  const rack = new T.Group();
  rack.name = "festival-lights";
  root.add(rack);
  const b = new Bricks(),
    cables: number[] = [],
    sources: T.Vector3[] = [];
  for (const street of streets) {
    const gate = gates[street.id];
    sources.push(new T.Vector3(gate.x, seafloor(gate.x, gate.z) + 4.8, gate.z));
    for (let i = 0; i < 13; i++) {
      const theta = (i * pi) / 12;
      const w = Math.cos(theta) * 4.6;
      const x = gate.x + w * Math.cos(gate.theta),
        z = gate.z - w * Math.sin(gate.theta);
      b.part(
        lantern,
        0xffc055,
        x,
        seafloor(gate.x, gate.z) + 3.49 + Math.sin(theta) * 4.6,
        z,
        0.109,
        0.22,
        0.109,
      );
    }
    for (let i = 0; i < 8; i++) {
      const { x, z, u, v } = crossSection(street.id, 0.084 + i * 0.118);
      const h = seafloor(x, z);
      const point = (f: number) =>
        new T.Vector3(x + f * v, h + 4.85 + 0.067 * f * f, z - f * u);
      for (const s of [-1, 1]) {
        const p = point(4.2 * s);
        b.post(stone, p.x, h + 2.8, p.z, 0.055, 6.68);
      }
      for (let j = -5; j <= 5; j++) {
        const p = point(0.828 * j);
        if (j < 5)
          cables.push(...p.toArray(), ...point(0.828 * (j + 1)).toArray());
        const size = j % 3 === 0 ? 0.123 : 0.071;
        b.part(
          lantern,
          colours[(street.id + i + j + 8) % 4],
          p.x,
          p.y - 0.115,
          p.z,
          size,
          size * 2.56,
          size,
        );
      }
      const lamp = point(2.87 * (i % 2 ? 1 : -1));
      lamp.y = h + 3.32;
      sources.push(lamp);
    }
  }
  const wire = new T.BufferGeometry();
  wire.setAttribute("position", new T.Float32BufferAttribute(cables, 3));
  rack.add(
    new T.LineSegments(
      wire,
      new T.LineBasicMaterial({
        color: 0x483533,
        transparent: true,
        opacity: 0.76,
      }),
    ),
  );
  b.finish(rack);
  const pool = Array.from({ length: 4 }, () => {
    const bulb = new T.PointLight(0xffb463, 0, 13, 1.7);
    rack.add(bulb);
    return { bulb, source: undefined as T.Vector3 | undefined };
  });
  const pos = new T.Vector3();
  return (t: number) => {
    pos.copy(focus.value);
    pos.z += inlet;
    const near = sources.filter((v) => v.distanceToSquared(pos) < 14 * 14);
    for (const slot of pool) {
      if (slot.source && near.includes(slot.source))
        near.splice(near.indexOf(slot.source), 1);
      else slot.source = undefined;
    }
    for (const slot of pool) {
      if (!slot.source) slot.source = near.pop();
      const { source, bulb } = slot;
      if (!source) {
        bulb.intensity = 0;
        continue;
      }
      bulb.position.copy(source);
      const fade = 1 - T.MathUtils.smoothstep(source.distanceTo(pos), 9, 14);
      bulb.intensity = fade * (32 + 1.3 * Math.sin(t * 1.51 + source.z));
    }
  };
}
