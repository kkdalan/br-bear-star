import { Clip, vary } from "./synth";
import type { Mixer } from "./mixer";
import type { Layer } from "../world/regions/types";

// "After the tide" — a 16-bar walk from Fmaj9 to the harbour and back.
// Each row holds the bass note, a compact piano voicing and guitar answers.
// Empty beats and the second pass leave room for the shore and little paws.
const measures = [
  [41, [57, 60, 64, 67], [72, 0, 69, 67]],
  [40, [55, 59, 62, 67], [64, 0, 0, 0]],
  [38, [53, 57, 60, 64], [65, 69, 72, 76]],
  [36, [52, 55, 58, 62], [74, 0, 67, 0]],
  [34, [53, 57, 60, 62], [65, 0, 69, 72]],
  [33, [52, 55, 60, 64], [71, 0, 67, 0]],
  [31, [53, 57, 58, 62], [69, 65, 62, 0]],
  [36, [52, 57, 58, 62], [64, 0, 67, 0]],
  [41, [57, 60, 64, 67], [69, 0, 72, 76]],
  [45, [55, 60, 64, 67], [79, 0, 76, 0]],
  [43, [53, 58, 62, 65], [74, 0, 70, 69]],
  [36, [52, 57, 58, 62], [67, 0, 0, 0]],
  [38, [53, 57, 60, 64], [65, 0, 69, 72]],
  [43, [53, 57, 59, 64], [71, 0, 64, 62]],
  [36, [53, 55, 58, 62], [65, 0, 62, 0]],
  [36, [52, 55, 58, 62], [64, 0, 0, 0]],
] as const;
const piano = () => {
  const c = new Clip(3.4);
  for (const [i, amp] of [0.111, 0.052, 0.031, 0.018, 0.012, 0.006].entries()) {
    const f = (i + 1) * 261.626 * (1 + 0.00016 * i * i);
    c.note(0, 3.33, f, f, amp, 0.008, 5 + i * 2.8);
    c.note(0.002, 3.31, f * 1.002, f * 1.002, amp * 0.42, 0.014, 6 + i * 2.9);
  }
  return c.air(0, 0.082, 420, 1880, 0.038, 0.006);
};
const guitar = () => {
  const c = new Clip(2.55);
  for (let i = 1; i <= 9; i++) {
    const f = 523.25 * i;
    const amp = (0.22 * Math.sin(i * 0.78)) / i;
    c.note(0, 2.46, f * 1.004, f, amp, 0.002, 5.91 + i * 1.5, 32);
  }
  return c.air(0, 0.069, 810, 4330, 0.093, 0.003);
};
const bass = () =>
  new Clip(2.17)
    .note(0, 2.13, 112, 110, 0.18, 0.026, 4.55, 21)
    .note(0.004, 1.87, 221, 220, 0.089, 0.018)
    .note(0.008, 1.12, 332, 330, 0.043, 0.013);
const brush = () =>
  new Clip(0.52)
    .air(0, 0.48, 1450, 5490, 0.122, 0.027)
    .grains(0.025, 0.39, 24, 4300, 0.055);

const beat = 60 / 74;
export class Music {
  private tick = 0;
  private at = 0;
  constructor(private mix: Mixer) {}
  update(layer: Layer, minutes: number) {
    const m = this.mix;
    // Schedule in audio time, not render frames. After a stall, resume on a
    // single new eighth note rather than firing a backlog of missed notes.
    if (this.at < m.now - 0.04) this.at = m.now + 0.035;
    const quiet = layer === "underwater" || minutes < 360 || minutes >= 1200;
    while (this.at < m.now + 0.33) {
      const bar = Math.floor(this.tick / 8);
      const [root, chord, phrase] = measures[bar % measures.length];
      const i = this.tick % 8,
        at = this.at;
      const gentle = quiet ? 0.75 : 1;
      if (i === 0 || (i === 5 && bar % 4 !== 3)) {
        const volume = gentle * (i === 0 ? 0.59 : 0.31);
        chord.forEach((n, j) =>
          m.play(
            piano,
            "music",
            volume * vary(0.84, 1),
            2 ** ((n - 60) / 12),
            -0.28 + j * 0.11,
            at + 0.019 * j,
          ),
        );
      }
      if (i === 0 || (i === 4 && !quiet && bar % 2 === 0))
        m.play(
          bass,
          "music",
          i === 0 ? 0.85 : 0.48,
          2 ** ((root - 45) / 12),
          -0.04,
          at,
        );
      if (!quiet && (i === 2 || i === 6))
        m.play(brush, "music", 0.56, vary(0.95, 1.09), -0.35, at);
      const index = [0, 3, 4, 7].indexOf(i);
      const note = phrase[index];
      const answer =
        bar % 32 < 16 ? bar % 4 !== 3 : bar % 4 === 3 || bar % 4 === 1;
      if (note && answer && (!quiet || index % 2 === 0)) {
        const instrument =
          layer === "stars" || layer === "sky" ? piano : guitar;
        m.play(
          instrument,
          "music",
          gentle * 0.71,
          2 ** ((note - (instrument === piano ? 60 : 72)) / 12),
          0.31,
          at + 0.029,
        );
      }
      this.at += beat * (i % 2 === 0 ? 0.59 : 0.41);
      this.tick++;
    }
  }
}
