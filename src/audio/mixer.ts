import { levels, type Channel } from "./levels";
import { hz, type Voice } from "./synth";

type Bus = Channel | "ui";
export type Track = { output: GainNode; source: AudioBufferSourceNode };

// One context per game. The cache is keyed by fixed voice factories, never
// by pitch, position or actor, so a long walk doesn't grow a sample library.
export class Mixer {
  private master: GainNode;
  private buses: Record<Bus, GainNode>;
  private bank = new Map<Voice, AudioBuffer>();
  private beds = new Map<Voice, Track>();
  private paused = false;
  private submerged = false;
  private waterFilter: BiquadFilterNode;

  constructor(readonly ctx: AudioContext) {
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -9;
    limiter.knee.value = 8;
    limiter.ratio.value = 8;
    limiter.attack.value = 0.004;
    limiter.release.value = 0.2;
    limiter.connect(ctx.destination);
    this.master = ctx.createGain();
    this.master.gain.value = 0;
    this.master.connect(limiter);
    this.waterFilter = ctx.createBiquadFilter();
    this.waterFilter.frequency.value = 18000;
    this.waterFilter.Q.value = -3;
    this.waterFilter.connect(this.master);
    const bus = (output: AudioNode = this.master) => {
      const channel = ctx.createGain();
      channel.gain.value = 0;
      channel.connect(output);
      return channel;
    };
    this.buses = {
      effects: bus(),
      ui: bus(),
      nature: bus(),
      music: bus(this.waterFilter),
    };

    // A quiet pair of filtered reflections gives the instruments a room.
    for (const side of [-1, 1]) {
      const delay = ctx.createDelay();
      delay.delayTime.value = side === 1 ? 0.183 : 0.126;
      const filter = ctx.createBiquadFilter();
      filter.frequency.value = 2700;
      const wet = ctx.createGain();
      wet.gain.value = 0.14;
      this.buses.music.connect(delay).connect(filter).connect(wet);
      this.pan(wet, this.waterFilter, side * 0.8);
    }
    this.apply();
  }
  get now() {
    return this.ctx.currentTime;
  }

  private pan(from: AudioNode, to: AudioNode, pan: number) {
    if (!pan || !this.ctx.createStereoPanner) from.connect(to);
    else {
      const panner = this.ctx.createStereoPanner();
      panner.pan.value = pan;
      from.connect(panner).connect(to);
    }
  }

  apply() {
    const now = this.now;
    const gain = (node: GainNode, value: number) => {
      node.gain.setTargetAtTime(value, now, 0.018);
    };
    gain(this.master, levels.muted || document.hidden ? 0 : 1);
    gain(this.buses.ui, levels.effects / 100);
    gain(this.buses.effects, this.paused ? 0 : levels.effects / 100);
    gain(this.buses.nature, (levels.nature / 100) * (this.paused ? 0.48 : 1));
    gain(this.buses.music, (levels.music / 100) * (this.paused ? 0.83 : 1));
  }
  pause(paused: boolean) {
    if (paused === this.paused) return;
    this.paused = paused;
    this.apply();
  }

  underwater(active: boolean) {
    if (this.submerged === active) return;
    this.submerged = active;
    this.waterFilter.frequency.setTargetAtTime(
      active ? 840 : 18000,
      this.now,
      0.128,
    );
  }
  private sample(voice: Voice, stereo: boolean) {
    let buffer = this.bank.get(voice);
    if (!buffer) {
      const { data } = voice();
      buffer = this.ctx.createBuffer(stereo ? 2 : 1, data.length, hz);
      buffer.getChannelData(0).set(data);
      if (stereo) {
        // Offset the right channel by a third of a full seamless noise loop.
        const cut = Math.floor(data.length / 3),
          right = buffer.getChannelData(1);
        right.set(data.subarray(cut));
        right.set(data.subarray(0, cut), data.length - cut);
      }
      this.bank.set(voice, buffer);
    }
    return buffer;
  }

  play(voice: Voice, bus: Bus, level = 1, rate = 1, pan = 0, at = this.now) {
    if (
      document.hidden ||
      levels.muted ||
      !levels[bus === "ui" ? "effects" : bus] ||
      level <= 0
    )
      return;
    const source = this.ctx.createBufferSource();
    source.buffer = this.sample(voice, false);
    source.playbackRate.value = rate;
    const output = this.ctx.createGain();
    output.gain.value = level;
    source.connect(output);
    this.pan(output, this.buses[bus], pan);
    source.start(Math.max(at, this.now));
    return {source, output};
  }
  // Cross-fade independent layers. Never start a new loop on a region change.
  bed(voice: Voice, level: number, smoothing = 0.24) {
    let track = this.beds.get(voice);
    if (!track) {
      if (level < 0.001) return;
      const source = this.ctx.createBufferSource();
      source.buffer = this.sample(voice, true);
      source.loop = true;
      const output = this.ctx.createGain();
      output.gain.value = 0;
      source.connect(output).connect(this.buses.nature);
      source.start();
      track = { source, output };
      this.beds.set(voice, track);
    }
    track.output.gain.setTargetAtTime(level, this.now, smoothing);
  }
}
