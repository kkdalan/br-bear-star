import { Clip, vary } from "./synth";
import { bell, bubbles, cloth } from "./foley";
import { habitat, near } from "./habitat";
import { shops } from "../world/regions/honey-bay/plan";
import type { Mixer } from "./mixer";
import type { Layer } from "../world/regions/types";

const breeze = () => new Clip(5.13).loop(100, 415, 0.14).loop(436, 1480, 0.031);
const crown = () =>
  new Clip(4.47).loop(440, 1800, 0.077).loop(1780, 5000, 0.053);
const breaker = () =>
  new Clip(6.21).loop(49, 370, 0.203).loop(360, 1200, 0.095);
const foam = () =>
  new Clip(4.73).loop(770, 3250, 0.135).loop(2440, 5810, 0.044);
const current = () => new Clip(5.37).loop(45, 215, 0.236).loop(240, 488, 0.059);
const rumble = () => new Clip(5.79).loop(38, 148, 0.3).loop(160, 680, 0.125);
const blizzard = () =>
  new Clip(4.12).loop(290, 910, 0.134).loop(1080, 2340, 0.031);
const rustle = () =>
  new Clip(1.35)
    .grains(0.03, 1.17, 162, 2830, 0.149)
    .air(0.04, 0.87, 970, 4110, 0.124, 0.32)
    .air(0.53, 0.78, 1530, 3370, 0.095, 0.198);
const embers = () =>
  new Clip(0.69)
    .grains(0.023, 0.6, 32, 1600, 0.342)
    .note(0.01, 0.21, 268, 87, 0.145, 0.004, 5, 3)
    .air(0.027, 0.48, 150, 390, 0.41, 0.065);
const wheel = () =>
  new Clip(0.84)
    .air(0.04, 0.7, 220, 1130, 0.17, 0.17)
    .note(0, 0.35, 168, 136, 0.097, 0.08)
    .note(0.109, 0.31, 365, 304, 0.036, 0.03)
    .air(0.46, 0.29, 97, 410, 0.31);
const tweets = () =>
  new Clip(1.1)
    .note(0, 0.175, 2160, 3420, 0.064, 0.035, 2, 2)
    .note(0.198, 0.114, 3000, 2420, 0.045, 0.024, 2)
    .note(0.332, 0.145, 2450, 3340, 0.055, 0.036, 2, 2)
    .note(0.71, 0.19, 3100, 2040, 0.034, 0.055, 2);
const gull = () =>
  new Clip(1.7)
    .note(0, 0.27, 736, 1190, 0.056, 0.14, 1, 2)
    .note(0.198, 0.61, 1160, 672, 0.061, 0.057, 2.7)
    .note(0.216, 0.45, 2350, 1310, 0.024, 0.05)
    .note(0.94, 0.46, 960, 610, 0.038, 0.091);
const cricket = () => {
  const c = new Clip(1.64);
  for (const beat of [0, 0.44, 1.04])
    for (let i = 0; i < 4; i++)
      c.note(beat + i * 0.053, 0.046, 3700, 4020, 0.029, 0.009, 1.6);
  return c;
};
const hum = () => new Clip(5.85).loop(118, 434, 0.068).loop(68, 160, 0.094);
const tower = shops.find((shop) => shop.style === "bakery");
const night = (minute: number) => minute < 360 || minute >= 1080;

export class Nature {
  private next = 0;
  private bird = 0;
  private texture = 0;
  private lastLayer?: Layer;
  private mill = 0;
  private minute?: number;

  constructor(private mix: Mixer) {}
  update(layer: Layer, x: number, z: number, minutes: number) {
    const m = this.mix,
      t = m.now;
    if (t < this.next && layer === this.lastLayer) return;
    if (layer !== this.lastLayer) {
      this.lastLayer = layer;
      this.bird = t + 1.45;
      this.texture = t + 0.45;
    }
    this.next = t + 0.096;
    const h = habitat(layer, x, z);
    const sky = layer === "sky",
      stars = layer === "stars",
      deep = layer === "underwater";
    const { sin, cos } = Math;
    const gust =
      0.6 + 0.19 * sin(t * 0.57) + 0.13 * sin(t * 1.31) + 0.08 * sin(t * 0.21);
    const surge = 0.5 + 0.5 * sin(t * 0.918 + 0.55 * sin(0.37 * t));
    const hiss = 0.5 + 0.5 * sin(t * 0.918 + 0.55 * sin(0.37 * t) - 0.94);
    const movement = 0.56 + 0.28 * sin(2.7 * t) + 0.16 * cos(4.6 * t);
    // The low crest arrives before the bright wash. A second, slower pulse
    // changes the strength of each wave, even when standing still.
    m.bed(breaker, h.sea * (0.31 + 0.54 * surge + 0.14 * cos(t * 0.347)));
    m.bed(foam, h.sea * (0.11 + 0.87 * hiss ** 2), 0.18);
    m.bed(breeze, (sky ? 1.08 : h.inside ? 0.08 : h.ground ? 0.65 : 0) * gust);
    m.bed(
      crown,
      (0.29 * Number(h.meadow) + h.leaves * (h.snow ? 0.45 : 0.96)) *
        gust *
        (0.45 + 0.68 * movement),
      0.143,
    );
    m.bed(current, deep ? 0.7 + 0.14 * sin(t * 0.71) : 0);
    m.bed(rumble, h.heat * (0.7 + 0.23 * sin(t * 2.2)));
    m.bed(blizzard, h.snow ? gust * 0.82 : 0);
    m.bed(hum, stars ? 0.78 + 0.2 * sin(t * 0.46) : 0);

    // Chime only for a natural hour change near the actual bakery tower.
    // Time skips, loading saves and opening the map should not replay it.
    const minute = Math.floor(minutes);
    if (
      tower &&
      h.ground &&
      !night(minutes) &&
      minute % 60 === 0 &&
      this.minute === minute - 1
    ) {
      const strength = near(Math.hypot(x - tower.x, z - tower.z), 4, 23);
      m.play(bell, "nature", strength * 0.93, 0.5);
      m.play(bell, "nature", strength * 0.58, 0.375, 0, t + 0.89);
    }
    this.minute = minute;
    if (h.mill && t >= this.mill) {
      m.play(wheel, "nature", h.mill * 0.68, vary(0.92, 1.05));
      this.mill = t + 2.69;
    }
    if (t >= this.texture) {
      const pan = vary(-0.71, 0.71);
      this.texture = t + vary(1.4, 3.85);
      if (deep) m.play(bubbles, "nature", 0.46, vary(0.78, 1.35), pan);
      else if (h.lava) m.play(embers, "nature", h.heat, vary(0.7, 1.42), pan);
      else if (h.leaves > 0.08 || h.meadow)
        m.play(rustle, "nature", 0.32 + 0.66 * h.leaves, vary(0.75, 1.32), pan);
      else if (h.sea > 0.42)
        m.play(cloth, "nature", 0.35, vary(0.51, 0.88), pan);
    }
    if (t >= this.bird) {
      const pan = vary(-0.78, 0.78);
      this.bird = t + vary(5.7, 12.9);
      if (stars || sky || h.snow) {
        const rate = [0.5, 0.75, 1, 1.25, 1.5][Math.floor(Math.random() * 5)];
        m.play(bell, "nature", h.snow ? 0.26 : 0.43, rate, pan);
        if (stars) m.play(bell, "nature", 0.23, rate * 1.5, -pan, t + 0.66);
      } else if (h.ground && !h.lava && !h.inside) {
        if (night(minutes)) {
          if (h.meadow) m.play(cricket, "nature", 0.54, vary(0.81, 1.05), pan);
          this.bird = t + vary(3.1, 6.6);
        } else if (h.sea > 0.48)
          m.play(gull, "nature", 0.47, vary(0.84, 1.08), pan);
        else
          m.play(tweets, "nature", 0.55 + gust * 0.23, vary(0.73, 1.15), pan);
      }
    }
  }
}
