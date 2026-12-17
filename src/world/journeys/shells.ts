import { Bricks, pi, sides } from "../buildings/kit";
import { pearl, gold, marble, lightOrb } from "./studio";

// Ribbed scallop valve, a motif shared by the diving gate and palace.
export function shell(b: Bricks, r: number) {
  const valve = b.stretch(r, r, r);
  for (let i = -5; i <= 5; i++) {
    const theta = i * 0.218;
    const k = valve.at(0, 0, 0, 0, theta);
    const len = 1.64 - Math.abs(i) * 0.078;
    k.dome(
      i % 2 ? 0xffded1 : 0xffeee0,
      0,
      len * 0.5,
      0,
      0.19,
      len * 0.51,
      0.16,
    );
    k.dome(
      i % 2 ? 0xe99994 : 0xffb79d,
      0,
      len * 0.53,
      0.119,
      0.084,
      len * 0.45,
      0.073,
    );
    k.dome(gold, 0, len + 0.012, 0, 0.038);
  }
  valve.part(pearl, 0xfff4d8, 0, 0.29, 0.42, 0.32, 0.32, 0.32);
  valve.part(lightOrb, 0xfffcdb, -0.098, 0.41, 0.7, 0.061, 0.061, 0.046);
  for (const s of sides)
    valve
      .at(0, 0, 0.29, 0, pi * 0.05 * s)
      .dome(marble, 0.42 * s, 0, 0, 0.44, 0.12, 0.29);
}
