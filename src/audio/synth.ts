// Build short mono samples in memory. Noise is band limited and scaled by
// measured RMS, so a soft thump is audible even through small laptop speakers.
export const hz = 24000;
export const vary = (a: number, b: number) => a + Math.random() * (b - a);
export type Voice = () => Clip;

export class Clip {
  data: Float32Array;
  constructor(length: number) {
    this.data = new Float32Array(Math.ceil(length * hz));
  }

  private add(
    at: number,
    length: number,
    level: number,
    attack: number,
    fall: number,
    value: (i: number) => number,
  ) {
    const start = Math.round(at * hz);
    const n = Math.min(Math.round(length * hz), this.data.length - start);
    const rise = Math.max(1, attack * hz);
    const tail = Math.max(1, Math.min(n / 4, hz * 0.038));
    const decay = Math.exp(-fall / n);
    let amp = level;
    for (let i = 0; i < n; i++) {
      this.data[start + i] +=
        amp * Math.min(1, i / rise, (n - i - 1) / tail) * value(i);
      if (i >= rise) amp *= decay;
    }
    return this;
  }

  // Start/end frequencies in Hz. Sweep a resonator quickly at the point of
  // contact, or keep its frequency steady for a bell/string partial.
  note(
    at: number,
    length: number,
    from: number,
    to: number,
    level: number,
    attack = 0.005,
    fall = 5,
    bend = 1,
  ) {
    const step = (2 * Math.PI) / hz;
    let phase = 0;
    return this.add(at, length, level, attack, fall, (i) => {
      const pitch = to + (from - to) * (1 - i / (length * hz)) ** bend;
      phase += pitch * step;
      return Math.sin(phase);
    });
  }

  air(
    at: number,
    length: number,
    low: number,
    high: number,
    level: number,
    attack = 0.008,
    fall = 3.4,
  ) {
    const noise = band(Math.ceil(length * hz), low, high);
    return this.add(at, length, level, attack, fall, (i) => noise[i]);
  }

  // Overlap the ends of the noise, avoiding a click each time a tide repeats.
  loop(low: number, high: number, level: number) {
    const n = this.data.length,
      overlap = 1200;
    const noise = band(n + overlap, low, high);
    for (let i = 0; i < n; i++) {
      const angle = ((i / overlap) * Math.PI) / 2;
      this.data[i] +=
        level *
        (i >= overlap
          ? noise[i]
          : Math.cos(angle) * noise[n + i] + Math.sin(angle) * noise[i]);
    }
    return this;
  }

  // Irregular grains for loose sand, crumbs and the leading edge of spray.
  grains(
    at: number,
    length: number,
    count: number,
    pitch: number,
    level: number,
  ) {
    for (let i = 0; i < count; i++) {
      const t = Math.random(),
        f = pitch * vary(0.5, 1.62);
      this.air(
        at + length * t * t,
        vary(0.005, 0.038),
        f * 0.5,
        f * 1.8,
        level * (1 - 0.7 * t) * vary(0.35, 1),
        0.001,
        4,
      );
    }
    return this;
  }
}

function band(size: number, low: number, high: number) {
  const data = new Float32Array(size);
  const slow = 1 - Math.exp((-2 * Math.PI * low) / hz);
  const fast = 1 - Math.exp((-2 * Math.PI * high) / hz);
  let a = 0,
    b = 0,
    c = 0,
    power = 0;
  for (let i = 0; i < size; i++) {
    const r = Math.random() * 2 - 1;
    a += fast * (r - a);
    b += fast * (a - b);
    c += slow * (b - c);
    const v = b - c;
    data[i] = v;
    power += v * v;
  }
  const norm = 0.22 / Math.sqrt(power / size || 1);
  for (let i = 0; i < size; i++) data[i] *= norm;
  return data;
}
