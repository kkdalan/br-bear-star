import { Clip, hz, vary, type Voice } from "./synth";
import type { Ranged } from "../combat/ranged/catalog";

export const bowDraw = () =>
  new Clip(0.46)
    .air(0, 0.41, 430, 2800, 0.066, 0.18, 1.2)
    .note(0.16, 0.25, 201, 375, 0.041, 0.1, 1.7)
    .grains(0.04, 0.36, 16, 1350, 0.08);

// A short positive pressure front and a longer rarefaction. Reflections lose
// high frequencies, so their time constants grow with the delay.
function pulse(c: Clip, at: number, width: number, level: number) {
  const start = Math.round(at * hz);
  const n = Math.min(c.data.length - start, Math.ceil(width * hz * 10));
  for (let i = 0; i < n; i++) {
    const x = i / (hz * width);
    c.data[start + i] += level * (1 - x) * Math.exp(-x) * Math.min(1, i / 4);
  }
}
function action(c: Clip, at: number, level: number) {
  c.air(at, 0.026, 950, 8750, level, 0.0005, 4)
    .air(at + 0.013, 0.047, 400, 3400, level * 0.69, 0.0008, 4)
    .note(at, 0.047, 2190, 2090, 0.19 * level, 0.0006, 6)
    .note(at + 0.013, 0.041, 913, 830, 0.32 * level, 0.0006, 6);
}
function master(c: Clip) {
  for (let i = 0; i < c.data.length; i++)
    c.data[i] = 0.96 * Math.tanh(c.data[i] * 1.43);
  return c;
}
function report(
  width: number,
  tail: number,
  high: number,
  body: number,
  bolt: number,
) {
  const c = new Clip(tail + 0.25);
  pulse(c, 0, width, 1.68);
  pulse(c, 0.0047, width * 1.6, 0.62);
  c.air(0, 0.043, 1800, high, 1.34, 0.0003, 4.9)
    .air(0.001, 0.105, 520, 4500, 0.88, 0.0007, 5.4)
    .air(0.002, tail * 0.34, 65, body, 0.99, 0.001, 5.4)
    .air(0.018, tail, 95, 1380, 0.49, 0.006, 6.2);
  for (const [i, delay] of [0.031, 0.084, 0.152, 0.274, 0.43].entries()) {
    const at = delay * tail + vary(0.001, 0.007),
      gain = 0.47 / (i + 1);
    pulse(c, at, width * (1.4 + i * 0.3), gain);
    c.air(at, tail * 0.64, 105, 4300 / (i + 1), gain, 0.001 + i * 0.003, 5);
  }
  if (bolt > 0.2) {
    action(c, bolt, 0.54);
    c.air(bolt + 0.028, 0.16, 720, 5100, 0.23, 0.041, 1.9);
    action(c, bolt + 0.18, 0.62);
    action(c, bolt + 0.236, 0.3);
  } else action(c, bolt, 0.32);
  return master(c);
}
export const reports: Record<Ranged["id"], Voice> = {
  bow: () =>
    new Clip(0.41)
      .air(0, 0.037, 800, 6300, 0.29, 0.001)
      .note(0, 0.24, 442, 173, 0.34, 0.001, 5, 6)
      .note(0, 0.16, 838, 350, 0.15, 0.001, 5, 6)
      .air(0.02, 0.36, 1650, 6200, 0.132, 0.032, 4),
  pistol: () => report(0.00105, 0.37, 9950, 940, 0.059),
  rifle: () => report(0.00139, 0.46, 8550, 740, 0.038),
  sniper: () => report(0.00219, 0.98, 9450, 475, 0.31),
  aurora: () => report(0.00286, 1.38, 7820, 370, 0.51),
  rocket: () => {
    const c = new Clip(0.96)
      .air(0, 0.13, 140, 5600, 0.86, 0.0009, 5)
      .air(0.003, 0.49, 45, 348, 0.87, 0.005, 5)
      .air(0.024, 0.86, 78, 1580, 0.68, 0.052, 3.7)
      .air(0.053, 0.73, 970, 6200, 0.29, 0.092, 4);
    pulse(c, 0, 0.0032, 1.42);
    return master(c);
  },
};
// Three stable factories give the mixer three independent noise takes for a burst.
const burst: Voice[] = [
  reports.rifle,
  () => reports.rifle(),
  () => reports.rifle(),
];
let take = 0;
export const shotVoice = (id: keyof typeof reports) =>
  id === "rifle" ? burst[take++ % burst.length] : reports[id];
export const explosion = () => {
  const c = new Clip(1.93)
    .air(0, 0.16, 400, 8100, 1.1, 0.0007, 5)
    .air(0.003, 0.7, 36, 225, 1.34, 0.004, 5.3)
    .air(0.008, 1.83, 47, 710, 0.79, 0.009, 5.7)
    .air(0.14, 1.64, 38, 176, 0.61, 0.037, 4.5)
    .grains(0.056, 1.14, 75, 2150, 0.52);
  pulse(c, 0, 0.004, 1.85);
  pulse(c, 0.022, 0.006, 1.13);
  for (const t of [0.102, 0.167, 0.32, 0.54])
    c.air(t, 0.69, 55, 900, 0.4, 0.005, 5);
  return master(c);
};
export const arrowHit = () =>
  new Clip(0.25)
    .air(0, 0.11, 146, 1850, 0.36, 0.001)
    .note(0, 0.195, 238, 76, 0.49, 0.002, 6, 4)
    .note(0.019, 0.2, 510, 440, 0.086);
export const slugHit = () =>
  new Clip(0.16)
    .air(0, 0.11, 360, 4750, 0.26, 0.001)
    .note(0, 0.14, 173, 63, 0.3, 0.001);
