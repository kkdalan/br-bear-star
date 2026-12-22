import { Clip, hz, vary, type Voice } from "./synth";
import type { SnackKind } from "../food/menu";

// A dry edge strike excites two slightly different discs. The upper
// resonances fade first, leaving a short metallic beat between the rims.
function coinStrike(clip: Clip, at: number, pitch: number, force: number) {
  clip
    .air(at, 0.008, 1250, 9900, 0.52 * force, 0.00015)
    .air(at + 0.004, 0.017, 600, 3600, 0.22 * force, 0.0002);
  for (const [ratio, length, level] of [
    [0.48, 0.024, 0.08],
    [1, 0.115, 0.115],
    [1.034, 0.089, 0.073],
    [2.29, 0.062, 0.088],
    [3.74, 0.034, 0.046],
  ]) {
    const freq = pitch * ratio;
    clip.note(at, length, freq, freq, force * level, 0.00025, 3.6);
  }
}

export const coinFlight: Voice = () => {
  const clip = new Clip(0.74)
    .air(0, 0.61, 380, 3200, 0.23, 0.32, 1.7)
    .air(0.16, 0.48, 2100, 7400, 0.17, 0.24, 1.8)
    .note(0.035, 0.51, 390, 1390, 0.048, 0.28, 1.7);
  coinStrike(clip, 0.51, 2290, 0.53);
  coinStrike(clip, 0.594, 2560, 0.32);
  return clip;
};

export const coinChime: Voice = () => {
  const clip = new Clip(0.27);
  coinStrike(clip, 0, 2083, 0.78);
  coinStrike(clip, 0.023, 2397, 0.45);
  coinStrike(clip, 0.078, 2766, 1);
  coinStrike(clip, 0.091, 2363, 0.56);
  coinStrike(clip, 0.138, 2531, 0.85);
  // Emphasize the rim clicks and soften the low thud.
  const { data } = clip;
  for (let i = data.length - 1; i > 0; i--)
    data[i] = 1.13 * data[i] - 0.29 * data[i - 1];
  return clip;
};

// A short shearing hiss, then the two halves meet at the stop.
export const snip: Voice = () =>
  new Clip(0.23)
    .air(0, 0.086, 1550, 8500, 0.29, 0.009)
    .air(0.023, 0.064, 4800, 9900, 0.25, 0.003)
    .air(0.042, 0.045, 690, 4600, 0.29, 0.001)
    .note(0.043, 0.08, 3940, 3540, 0.12, 0.001)
    .note(0.044, 0.105, 2070, 1980, 0.11, 0.001);

// A fluttering inhale followed by a soft, airy whistle.
export const snore: Voice = () => {
  const c = new Clip(2.9)
    .air(0, 1.55, 95, 660, 0.36, 0.48, 1.6)
    .air(0.06, 1.32, 680, 1740, 0.11, 0.46, 2)
    .air(1.68, 1.12, 240, 1270, 0.2, 0.22)
    .note(1.76, 0.78, 525, 385, 0.03, 0.16);
  for (let i = 0; i < 1.55 * hz; i++) {
    const t = i / hz;
    const envelope = Math.sin((Math.PI * t) / 1.55) ** 1.25;
    const flutter = 0.58 + 0.42 * Math.cos(2 * Math.PI * (17 * t + 2 * t * t));
    const phase = 2 * Math.PI * (108 * t + 6 * t * t);
    c.data[i] =
      (c.data[i] +
        envelope * (0.13 * Math.sin(phase) + 0.065 * Math.sin(2 * phase))) *
      flutter;
  }
  return c;
};

// A plush paw compresses before the lighter toe rub. Swap the upper texture
// and the resonant part of the contact independently for each surface.
function pad(low = 125) {
  return new Clip(0.37)
    .note(0.009, 0.145, low * 1.63, low * 0.66, 0.19, 0.005, 5, 3)
    .air(0, 0.155, 58, 335, 0.55, 0.009)
    .air(0.026, 0.106, 155, 710, 0.27);
}

// Shorter, softer compression for walking. Keep the same surface rustle
// as a full impact, with a separate cached sample for each gait.
function lightPad(low = 125) {
  return new Clip(0.37)
    .note(0.009, 0.096, low * 1.75, low * 0.95, 0.08, 0.008, 5, 3)
    .air(0, 0.102, 140, 425, 0.26, 0.012)
    .air(0.021, 0.088, 220, 810, 0.21);
}

const pawSounds = (pad: (low?: number) => Clip) => ({
  grass: () =>
    pad()
      .air(0.01, 0.2, 1360, 4400, 0.26, 0.026)
      .grains(0.015, 0.14, 24, 3100, 0.28),
  dirt: () =>
    pad(135)
      .grains(0.003, 0.13, 18, 1230, 0.4)
      .air(0.033, 0.17, 480, 2250, 0.23),
  sand: () =>
    pad(108)
      .air(0.022, 0.23, 440, 3100, 0.36, 0.029)
      .grains(0.007, 0.19, 39, 2180, 0.22),
  snow: () =>
    pad(93)
      .air(0.003, 0.21, 550, 2240, 0.34, 0.038)
      .grains(0.024, 0.19, 52, 3250, 0.29)
      .note(0.044, 0.122, 720, 405, 0.055, 0.032, 3),
  wood: () =>
    pad(134)
      .note(0.003, 0.225, 226, 196, 0.18, 0.002)
      .note(0.002, 0.19, 432, 411, 0.085, 0.002)
      .air(0, 0.078, 850, 2600, 0.37, 0.003),
  stone: () =>
    pad(155)
      .air(0, 0.07, 720, 4700, 0.38, 0.003)
      .note(0.006, 0.086, 630, 530, 0.11, 0.002)
      .air(0.063, 0.08, 800, 3100, 0.126),
  cloud: () =>
    pad(145)
      .air(0.009, 0.25, 600, 3200, 0.26, 0.027)
      .note(0.015, 0.31, 787, 787, 0.055),
  star: () =>
    pad(148)
      .note(0.015, 0.33, 1046.5, 1046.5, 0.062)
      .note(0.02, 0.28, 1568, 1568, 0.03),
});
export const feet = pawSounds(pad);
export const walkingFeet = pawSounds(lightPad);
export type Surface = keyof typeof feet;

// The same rounded fundamental and soft third harmonic tie the three cues together.
export const tiptoe = () =>
  new Clip(0.135)
    .note(0, 0.048, 295, 740, 0.124, 0.004, 1.4, 1.8)
    .note(0.019, 0.11, 715, 415, 0.094, 0.009, 4, 2.5)
    .note(0, 0.058, 885, 2220, 0.019, 0.004, 4, 1.8);
export const touchdown = () =>
  new Clip(0.245)
    .note(0, 0.136, 659, 262, 0.154, 0.005, 3, 2.1)
    .note(0, 0.093, 1977, 786, 0.026, 0.003, 4, 2.1)
    .note(0.087, 0.152, 262, 392, 0.098, 0.007, 4, 2);
export const leap = () =>
  new Clip(0.29)
    .note(0, 0.058, 494, 330, 0.115, 0.004, 2)
    .note(0.035, 0.185, 330, 988, 0.153, 0.012, 1.9, 1.6)
    .note(0.035, 0.16, 990, 2964, 0.028, 0.009, 3, 1.6)
    .note(0.153, 0.13, 988, 1319, 0.077, 0.008, 4, 2);
export const settle = () => pad(88).air(0.034, 0.27, 240, 1270, 0.42, 0.043);
export const cloth = () =>
  new Clip(0.36)
    .air(0, 0.144, 850, 3670, 0.29, 0.049)
    .air(0.125, 0.2, 620, 2100, 0.22, 0.052)
    .grains(0.06, 0.16, 15, 1680, 0.12);
export const pet = () =>
  new Clip(0.65)
    .air(0.019, 0.26, 490, 1760, 0.32, 0.071)
    .note(0.046, 0.21, 395, 529, 0.071, 0.035, 2)
    .note(0.214, 0.34, 558, 473, 0.078, 0.039, 3);
export const tap = () =>
  new Clip(0.128)
    .note(0, 0.105, 655, 540, 0.088, 0.005, 5)
    .note(0.008, 0.11, 1100, 1090, 0.034)
    .air(0, 0.04, 460, 1800, 0.13);
export const equip = () =>
  new Clip(0.24)
    .air(0, 0.048, 1300, 6200, 0.21, 0.002)
    .note(0, 0.066, 460, 315, 0.14, 0.002, 4)
    .note(0.045, 0.16, 1175, 1175, 0.12, 0.002, 4)
    .note(0.046, 0.105, 2410, 2400, 0.045, 0.001);
export const turn = () =>
  new Clip(0.29)
    .air(0.004, 0.14, 1620, 5700, 0.28, 0.036)
    .air(0.06, 0.21, 375, 1500, 0.32, 0.055)
    .grains(0.17, 0.08, 12, 2400, 0.095);
// A rising breath and a sequence of glass harmonics as the sill clears the ground.
export const portalRise = () => {
  const sound = new Clip(1.32)
    .air(0, 1.15, 180, 1450, 0.26, 0.48)
    .air(0.22, 0.95, 1200, 5300, 0.15, 0.52)
    .note(0, 1.12, 147, 587, 0.077, 0.27, 2.8, 0.7);
  [294, 440, 587, 740, 880, 1175].forEach((pitch, i) => {
    const at = 0.035 + i * (0.216 - 0.009 * i);
    sound.note(at, 0.42, pitch, pitch, 0.094, 0.015);
    sound.note(at, 0.23, pitch * 2.01, pitch * 2, 0.027);
  });
  return sound;
};

export const portalOpen = () =>
  new Clip(1.16)
    .air(0, 0.51, 450, 3400, 0.28, 0.12)
    .note(0, 0.91, 587, 587, 0.118)
    .note(0.044, 0.92, 880, 880, 0.087)
    .note(0.118, 1, 1479, 1479, 0.071)
    .note(0.19, 0.71, 2352, 2349, 0.036);

export const sparkle = () =>
  new Clip(0.81)
    .note(0, 0.53, 784, 784, 0.095)
    .note(0.096, 0.66, 1175, 1175, 0.092)
    .note(0.115, 0.51, 1568, 1568, 0.035);

// Tiny, rapidly rising resonances inside bubbles form the splash, with
// distinct air and body components on either side of the waterline.
function drops(c: Clip, n: number, length: number, scale: number) {
  for (let i = 0; i < n; i++) {
    const f = vary(365, 1420) * scale;
    c.note(
      0.025 + Math.random() * length,
      vary(0.035, 0.126),
      f,
      f * vary(1.2, 1.62),
      vary(0.037, 0.084),
      0.003,
      4,
      2,
    );
  }
  return c;
}
export const splash = () =>
  drops(new Clip(0.91), 34, 0.54, 1.1)
    .air(0.01, 0.67, 130, 680, 0.55, 0.041)
    .air(0.035, 0.82, 1030, 5160, 0.46, 0.08)
    .grains(0.12, 0.53, 74, 2300, 0.32);
export const paddle = () =>
  drops(new Clip(0.59), 13, 0.34, 1.03)
    .air(0.01, 0.46, 115, 790, 0.43, 0.087)
    .air(0.06, 0.43, 770, 3450, 0.32, 0.047)
    .grains(0.079, 0.36, 33, 2200, 0.19);
export const bubbles = () =>
  drops(new Clip(0.73), 11, 0.62, 0.58).air(0.012, 0.51, 75, 355, 0.3, 0.084);
export const fin = () =>
  drops(new Clip(0.69), 7, 0.54, 0.47)
    .air(0, 0.61, 54, 289, 0.56, 0.126)
    .air(0.12, 0.36, 230, 780, 0.24, 0.108);
export const dive = () =>
  drops(new Clip(1.65), 42, 1.35, 0.53)
    .air(0, 1.1, 405, 3300, 0.38, 0.12)
    .air(0.16, 1.43, 52, 400, 0.68, 0.28)
    .note(0.085, 0.88, 225, 64, 0.096, 0.128, 3, 2);

function pastry(crisp: number, pitch: number) {
  return new Clip(0.37)
    .note(0.01, 0.13, 353, 194, 0.081, 0.019, 4, 3)
    .air(0.014, 0.176, 151, 490, 0.37, 0.023)
    .air(0, 0.192, 345, 1060, 0.37, 0.017)
    .note(0.024, 0.129, 315, 166, 0.088, 0.019, 4, 2)
    .grains(0.005, 0.19, Math.round(8 + crisp * 50), pitch, 0.49 * crisp)
    .air(0.012, 0.255, 1260, 5150, 0.46 * crisp, 0.037);
}
export const bites: Record<Exclude<SnackKind, "drink">, Voice> = {
  chicken: () => pastry(1, 2300).grains(0.08, 0.22, 24, 1430, 0.35),
  onigiri: () => pastry(0.24, 1280).grains(0.006, 0.07, 13, 3600, 0.15),
  matcha: () => pastry(0.12, 950).air(0.049, 0.23, 180, 710, 0.37, 0.049),
  donut: () => pastry(0.29, 1550).note(0.034, 0.154, 240, 196, 0.087, 0.008),
  taiyaki: () => pastry(0.62, 1750).grains(0.052, 0.1, 14, 2900, 0.26),
};
export const chew = () =>
  new Clip(0.25)
    .air(0.008, 0.131, 302, 1470, 0.29, 0.021)
    .grains(0.023, 0.07, 9, 1390, 0.19)
    .note(0.043, 0.154, 254, 131, 0.11, 0.01, 4, 2)
    .note(0.079, 0.091, 380, 265, 0.044);
export const sip = () =>
  drops(new Clip(0.42), 8, 0.27, 1.16)
    .air(0.01, 0.38, 800, 2700, 0.26, 0.094, 2)
    .note(0.04, 0.25, 468, 553, 0.045, 0.075, 1.9);
export const gulp = () =>
  new Clip(0.32)
    .note(0.006, 0.123, 390, 183, 0.11, 0.021, 3, 2)
    .note(0.102, 0.176, 187, 269, 0.087, 0.014)
    .air(0.027, 0.21, 112, 800, 0.29, 0.026);

export const bell = () =>
  new Clip(2.36)
    .note(0, 2.24, 784, 784, 0.115, 0.01)
    .note(0, 1.21, 1571, 1571, 0.051)
    .note(0, 0.86, 2079, 2079, 0.018)
    .note(0.018, 1.79, 786, 786, 0.029);
export const soaring = () => {
  const c = new Clip(3.8).air(0, 3.65, 260, 1240, 0.15, 1.88, 4);
  for (const [i, n] of [0, 7, 12, 16, 19, 24, 26, 31].entries()) {
    const f = 196 * 2 ** (n / 12);
    c.note(i * 0.361, 1.54, f, f, 0.095, 0.029).note(
      i * 0.361,
      1,
      f * 2,
      f * 2,
      0.024,
      0.013,
    );
  }
  return c;
};

// Air displaced by a paw, the ring of a passing blade, and a separate contact sound.
export const dashWind = () =>
  new Clip(0.38)
    .air(0, 0.29, 105, 690, 0.74, 0.042, 4)
    .air(0.008, 0.22, 860, 4700, 0.42, 0.048, 5)
    .air(0.066, 0.31, 250, 1380, 0.38, 0.046, 4);
export const swish = () =>
  new Clip(0.198)
    .air(0, 0.153, 720, 3620, 0.43, 0.046, 5)
    .air(0.014, 0.159, 147, 825, 0.66, 0.049, 6);
export const cutAir = () => swish().note(0.036, 0.124, 2130, 660, 0.052, 0.012);
export const smack = () =>
  new Clip(0.284)
    .air(0, 0.075, 680, 4120, 0.58, 0.001)
    .air(0.002, 0.109, 87, 1090, 0.68, 0.003)
    .note(0.004, 0.25, 215, 49, 0.45, 0.002, 7, 3);
export const ringHit = () =>
  smack()
    .note(0.002, 0.265, 1702, 1533, 0.094, 0.001, 6)
    .note(0, 0.151, 2916, 2844, 0.051, 0.001);
export const hop = () =>
  new Clip(0.182)
    .note(0, 0.148, 196, 472, 0.114, 0.003, 4)
    .air(0.004, 0.1, 210, 670, 0.28);

export const coil = () =>
  new Clip(0.92)
    .note(0, 0.84, 86, 313, 0.12, 0.14, 2, 3)
    .air(0.05, 0.76, 190, 2300, 0.25, 0.33);
export const launch = () =>
  new Clip(0.32)
    .note(0, 0.27, 184, 56, 0.39, 0.004, 6, 3)
    .air(0, 0.24, 320, 4200, 0.62, 0.024);
// The rim strikes first, then the braced plate and its fittings vibrate.
export const shieldHit: Voice = () =>
  new Clip(0.56)
    .air(0, 0.026, 1150, 7200, 0.49, 0.0004, 4)
    .air(0.001, 0.092, 160, 1350, 0.58, 0.001, 4)
    .note(0.002, 0.21, 164, 66, 0.36, 0.003, 5, 7)
    .note(0.002, 0.32, 226, 204, 0.18, 0.001, 5, 8)
    .note(0.001, 0.48, 367, 356, 0.135, 0.001, 5, 9)
    .note(0.003, 0.43, 587, 582, 0.102, 0.001, 5)
    .note(0, 0.28, 973, 960, 0.096, 0.0006, 5)
    .note(0, 0.17, 1718, 1695, 0.075, 0.0005, 5)
    .air(0.026, 0.045, 420, 3500, 0.22, 0.001, 5)
    .note(0.029, 0.22, 592, 586, 0.063, 0.001, 5)
    .air(0.067, 0.034, 710, 2600, 0.105, 0.001, 5);

// A clean deflection leaves a brighter ring above the same shield impact.
export const shieldParry: Voice = () =>
  shieldHit()
    .note(0.003, 0.55, 1451, 1438, 0.145, 0.001, 4)
    .note(0.004, 0.38, 2270, 2245, 0.1, 0.0008, 4.6)
    .note(0.001, 0.22, 3075, 3020, 0.07, 0.001, 4.4);
