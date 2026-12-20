import { Clip, hz, vary, type Voice } from "./synth";
import type { Spell } from "../combat/magic/catalog";

type Voices = Record<Spell["element"], Voice>;
const tau = 2 * Math.PI;

// Sweep a resonant band of air, rather than changing the pitch of a sine.
// The centre frequency and pressure can move independently as a gust turns.
function rush(
  clip: Clip,
  centre: (t: number) => number,
  pressure: (t: number) => number,
  q: number,
) {
  let low = 0,
    band = 0;
  for (let i = 0; i < clip.data.length; i++) {
    const t = i / hz;
    const f = 2 * Math.sin((Math.PI * centre(t)) / hz);
    const input = Math.random() * 2 - 1;
    low += f * band;
    band += f * (input - low - band / q);
    const edge = Math.min(1, i / 96, (clip.data.length - i - 1) / 960);
    clip.data[i] += (band * pressure(t) * edge) / Math.sqrt(f * q);
  }
  return clip;
}

// Inharmonic modes of differently sized ice fragments. Small pieces
// land later, ringing briefly over the much lower fracture of the sheet.
function chip(c: Clip, t: number, pitch: number, level: number) {
  c.air(t, 0.028, 860, 8300, level * 2, 0.0006);
  for (const ratio of [1, 1.61, 2.43]) {
    const f = pitch * ratio;
    c.note(t, vary(0.087, 0.24), f, f * 0.989, level / ratio, 0.0007, 5);
  }
}

// Keep the voice factories stable so each sound is generated and cached once.
export const incantations: Voices = {
  fire: () => {
    const c = new Clip(0.85)
      .air(0, 0.23, 120, 3900, 0.27, 0.046)
      .air(0.012, 0.42, 48, 330, 0.76, 0.057)
      .air(0.03, 0.8, 210, 1600, 0.36, 0.048, 1.9)
      .grains(0.061, 0.7, 59, 3300, 0.29);
    return rush(
      c,
      (t) => 155 + 1230 * Math.exp(-11 * t),
      (t) =>
        Math.min(1, t * 10) *
        Math.exp(-2.4 * t) *
        (0.39 + 0.09 * Math.sin(117 * t) + 0.04 * Math.sin(53 * t)),
      1.35,
    );
  },
  ice: () => {
    const c = new Clip(0.84)
      .air(0, 0.28, 149, 1530, 0.53, 0.005)
      .air(0, 0.79, 1800, 7200, 0.22, 0.026, 1.25);
    for (let i = 0; i < 15; i++) {
      const at = i * 0.044 + vary(0, 0.019);
      c.air(at, 0.077, 210, 1950, vary(0.22, 0.52), 0.0016);
      chip(c, at + 0.004, vary(950, 2880), vary(0.03, 0.067));
    }
    return c;
  },
  wind: () => {
    const c = new Clip(1.19)
      .air(0, 1.17, 53, 510, 0.43, 0.098, 1.45)
      .air(0.03, 1.1, 510, 3600, 0.21, 0.14, 1.5);
    const spin = (t: number) => tau * (2.05 * t + 0.85 * t * t);
    const gust = (t: number) =>
      Math.min(1, t * 9) *
      Math.exp(-0.92 * t) *
      (0.63 + 0.36 * Math.sin(spin(t) - 0.46));
    rush(
      c,
      (t) => 390 + 238 * Math.cos(spin(t)),
      (t) => 0.41 * gust(t),
      1.14,
    );
    return rush(
      c,
      (t) => 820 + 270 * Math.cos(spin(t) + 0.28) + 42 * Math.sin(37 * t),
      (t) => 0.12 * gust(t),
      7,
    );
  },
  thunder: () => {
    // Branches of the discharge arrive milliseconds apart. The low
    // frequencies persist after the short, bright electrical snap.
    const c = new Clip(1.42)
      .air(0, 0.062, 1050, 10200, 0.66, 0.0007)
      .air(0.008, 0.145, 355, 3900, 0.57, 0.002)
      .grains(0, 0.16, 44, 3600, 0.44)
      .air(0.079, 0.64, 45, 370, 0.74, 0.012)
      .air(0.094, 1.29, 36, 140, 0.53, 0.048, 2.5);
    for (const t of [0.019, 0.034, 0.069, 0.105, 0.158, 0.229])
      c.air(t, 0.022, 750, 8100, 0.67, 0.0005);
    return c;
  },
};

export const impacts: Voices = {
  fire: () =>
    new Clip(0.98)
      .air(0, 0.13, 210, 2800, 0.48, 0.006)
      .air(0.004, 0.49, 48, 235, 1.12, 0.008)
      .air(0.021, 0.91, 145, 1030, 0.64, 0.061, 2.4)
      .note(0, 0.24, 143, 49, 0.21, 0.004, 4, 3)
      .grains(0.032, 0.87, 72, 2600, 0.45),
  ice: () => {
    const c = new Clip(0.88)
      .air(0, 0.082, 450, 6500, 0.72, 0.001)
      .air(0.005, 0.24, 98, 940, 0.73, 0.003)
      .grains(0.01, 0.43, 49, 2900, 0.38);
    for (let i = 0; i < 26; i++) {
      const u = Math.random() ** 2;
      chip(
        c,
        0.009 + 0.62 * u,
        vary(930, 3250),
        vary(0.04, 0.092) * (1 - 0.77 * u),
      );
    }
    return c;
  },
  wind: () => {
    const c = new Clip(0.79)
      .air(0, 0.29, 46, 275, 0.91, 0.012)
      .air(0, 0.51, 216, 2350, 0.46, 0.04)
      .grains(0.052, 0.58, 32, 1420, 0.21);
    return rush(
      c,
      (t) => 165 + 1050 * Math.exp(-5.8 * t),
      (t) => 0.36 * Math.min(1, t * 28) * Math.exp(-4 * t),
      2.25,
    );
  },
  thunder: () => {
    const c = new Clip(1.54)
      .air(0, 0.091, 270, 6900, 0.86, 0.001)
      .air(0.137, 0.23, 132, 1340, 0.54, 0.003)
      .air(0.29, 0.38, 74, 630, 0.46, 0.016)
      .air(0.006, 0.34, 80, 790, 0.84, 0.006)
      .air(0.014, 0.78, 36, 196, 1.05, 0.017);
    for (const t of [0.1, 0.24, 0.45, 0.64, 0.87])
      c.air(t, 0.64, 43, 340 - 220 * t, 0.61 * (1 - t), 0.026, 3);
    return c;
  },
};
