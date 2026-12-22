import {
  shotVoice,
  reports,
  explosion,
  arrowHit,
  slugHit,
  bowDraw,
} from "./shots";
import { incantations, impacts } from "./incantations";
import type { Actor } from "../characters/controller";
import type { Passage } from "../world/regions/types";
import { breathSeconds } from "../animation/sleep";
import { Mixer, type Track } from "./mixer";
import { Nature } from "./nature";
import { Motion } from "./motion";
import { Music } from "./music";
import {
  bell,
  coinFlight,
  coinChime,
  swish,
  dashWind,
  cutAir,
  smack,
  snip,
  ringHit,
  hop,
  leap,
  coil,
  launch,
  shieldHit,
  shieldParry,
  cloth,
  dive,
  gulp,
  paddle,
  portalRise,
  portalOpen,
  snore,
  soaring,
  sparkle,
  splash,
  tap,
  equip,
  turn,
} from "./foley";
import { levels, type Channel } from "./levels";

class GameAudio {
  private mix?: Mixer;
  private nature?: Nature;
  private motion?: Motion;
  private music?: Music;
  private lastTap = -1;
  private nextPreview = 0;
  private enabled = true;

  // iOS Safari can grant activation on touchend rather than pointerdown.
  // Keep the gesture handler for resuming an interrupted audio session.
  private unlock = () => {
    if (!this.enabled || document.hidden || levels.muted) return;
    if (!this.mix) {
      try {
        const ctx = new AudioContext();
        this.mix = new Mixer(ctx);
        this.nature = new Nature(this.mix);
        this.motion = new Motion(this.mix);
        this.music = new Music(this.mix);
      } catch {
        this.enabled = false;
        return; // The game can still run in webviews without Web Audio.
      }
    }
    const ctx = this.mix.ctx;
    if (ctx.state !== "running") void ctx.resume().catch(() => {});
  };
  listen() {
    for (const event of ["touchend", "pointerdown", "keydown", "click"])
      window.addEventListener(event, this.unlock, {
        capture: true,
        passive: true,
      });
    document.addEventListener("visibilitychange", () => {
      const mix = this.mix;
      if (!mix) return;
      mix.apply();
      if (document.hidden) void mix.ctx.suspend().catch(() => {});
      else this.unlock();
    });
    window.addEventListener("pageshow", () => {
      if (this.mix) this.unlock();
    });
    const feedback = (e: Event) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      const button = target.closest(
        "#welcome button, dialog button, #menu-button",
      );
      if (
        !button ||
        button.matches(":disabled, [data-wear]") ||
        button.closest(
          ".sound-levels, #island-map, .bag-sections, #game-menu .page-tabs",
        ) ||
        (e.type === "focusin" && button.matches("#game-menu .menu-row"))
      )
        return;
      if (e instanceof PointerEvent && e.type === "pointerover") {
        if (
          e.pointerType !== "mouse" ||
          (e.relatedTarget instanceof Node && button.contains(e.relatedTarget))
        )
          return;
      }
      this.tap();
    };
    document.addEventListener("click", feedback, true);
    document.addEventListener("focusin", feedback);
    document.addEventListener("pointerover", feedback);
  }
  apply(preview?: Channel) {
    this.unlock();
    const mix = this.mix;
    if (!mix) return;
    mix.apply();
    if (preview && mix.now >= this.nextPreview) {
      if (preview === "effects") mix.play(sparkle, "ui", 0.65);
      if (preview === "nature") mix.play(paddle, "nature", 0.79);
      if (preview === "music") mix.play(bell, "music", 0.8, 0.75);
      this.nextPreview = mix.now + 0.22;
    }
  }
  tap() {
    const mix = this.mix;
    if (!mix || mix.now - this.lastTap < 0.079) return;
    this.lastTap = mix.now;
    mix.play(tap, "ui", 0.86);
  }
  menuSelection() {
    this.mix?.play(tap, "ui", 1, 1.13);
  }
  equip(wearing: boolean) {
    this.mix?.play(equip, "ui", 1, wearing ? 1 : 0.75);
  }
  page() {
    this.mix?.play(turn, "ui", 0.77);
  }
  select() {
    this.mix?.play(sparkle, "ui", 0.61, 0.88);
  }
  coin(phase: "fly" | "impact", force = 1) {
    this.mix?.play(
      phase === "fly" ? coinFlight : coinChime,
      "effects",
      0.9 * force,
      0.96 + Math.random() * 0.08,
    );
  }
  bowDraw() {
    this.mix?.play(bowDraw, "effects", 0.61);
  }
  shoot(id: keyof typeof reports) {
    this.mix?.play(
      shotVoice(id),
      "effects",
      id === "rifle" ? 0.69 : 0.82,
      0.98 + Math.random() * 0.04,
    );
  }
  shotHit(id: keyof typeof reports) {
    this.mix?.play(
      id === "rocket" ? explosion : id === "bow" ? arrowHit : slugHit,
      "effects",
      0.75,
    );
  }
  cast(id: keyof typeof incantations) {
    const mix = this.mix;
    if (!mix) return;
    const track = mix.play(
      incantations[id],
      "effects",
      0.78,
      0.97 + 0.06 * Math.random(),
    );
    // Thunder continues to roll even when the bolt has already vanished.
    if (!track || id === "thunder") return;
    return () => {
      const now = mix.now;
      track.output.gain.setTargetAtTime(0, now, 0.043);
      track.source.stop(now + 0.23);
    };
  }
  spellHit(id: keyof typeof impacts) {
    this.mix?.play(
      impacts[id],
      "effects",
      id === "thunder" ? 0.65 : 0.79,
      0.95 + 0.1 * Math.random(),
    );
  }
  dash() {
    this.mix?.play(dashWind, "effects", 0.94, 1);
  }
  swing(mode: number, step: number) {
    this.mix?.play(
      mode ? cutAir : swish,
      "effects",
      step === 3 ? 1.1 : 0.78,
      (mode === 2 ? 0.83 : 1.08) * (step === 2 ? 1.12 : 1),
    );
  }
  strike(mode: number, step: number) {
    this.mix?.play(
      mode ? ringHit : smack,
      "effects",
      step === 3 ? 1.05 : 0.85,
      step === 3 ? 0.79 : 1,
    );
  }
  deflect(perfect: boolean) {
    this.mix?.play(
      perfect ? shieldParry : shieldHit,
      "effects",
      perfect ? 1 : 0.9,
      0.97 + Math.random() * 0.06,
    );
  }
  mushroom(windup: boolean, heavy: boolean) {
    if (heavy) {
      this.mix?.play(windup ? coil : launch, "effects", 0.93);
      return;
    }
    this.mix?.play(hop, "effects", windup ? 0.77 : 0.36, windup ? 0.68 : 1.29);
  }
  portal(phase: "rise" | "open") {
    // The entrance pauses world audio. Both buses follow the effects slider.
    this.mix?.play(phase === "rise" ? portalRise : portalOpen, "ui", 0.9);
  }
  snip() {
    this.mix?.play(snip, "effects", 0.88, 0.94 + Math.random() * 0.12);
  }
  ceiling() {
    this.mix?.play(smack, "effects", 0.49, 0.83);
  }
  airJump() {
    this.mix?.play(leap, "effects", 0.92, 1.28);
  }
  potion() {
    const mix = this.mix;
    if (!mix) return;
    // The bag pauses world sounds. UI still follows the effects volume.
    mix.play(gulp, "ui", 1.1, 1.04);
    mix.play(sparkle, "ui", 0.84, 1.12, 0, mix.now + 0.22);
  }
  start() {
    this.mix?.play(sparkle, "ui", 0.77, 0.75);
  }
  journey(gate?: Passage | "wait") {
    const mix = this.mix;
    if (!mix) return;
    if (gate === "wait") {
      mix.play(bell, "effects", 1, 0.5);
      return;
    }
    if (gate?.via === "starlight") mix.play(soaring, "effects");
    else if (gate?.via === "dive") mix.play(dive, "effects", 0.58);
    else if (gate?.from === "reef") {
      mix.play(dive, "effects", 0.47, 1.32);
      mix.play(splash, "effects", 0.72, 1.04, 0, mix.now + 0.91);
    } else {
      mix.play(cloth, "effects", 0.59, 0.48);
      mix.play(bell, "effects", 0.68, gate?.via === "return" ? 0.75 : 1);
    }
  }

  private sleeper?: Actor;
  private snoreCycle = -1;
  private breath?: Track;

  private sleepSound(hero: Actor, paused: boolean) {
    const mix = this.mix;
    if (!mix) return;
    const cycle =
      hero.entry?.settled && !paused && !levels.muted && levels.effects > 0
        ? Math.floor(hero.sleepTime / breathSeconds)
        : -1;
    if (this.sleeper === hero && cycle === this.snoreCycle) return;
    this.sleeper = hero;
    this.snoreCycle = cycle;
    if (this.breath) {
      this.breath.output.gain.setTargetAtTime(0, mix.now, 0.012);
      this.breath.source.stop(mix.now + 0.06);
      this.breath = undefined;
    }
    if (cycle >= 0)
      this.breath = mix.play(snore, "effects", 0.8, 1 / hero.model.spec.scale);
  }

  background(hero: Actor, minutes: number, paused: boolean) {
    const mix = this.mix;
    if (!mix || document.hidden) return;
    mix.pause(paused);
    this.sleepSound(hero, paused);
    mix.underwater(hero.submerged);
    if (levels.muted || mix.ctx.state !== "running") return;
    this.nature?.update(
      hero.onCloud && hero.pos.y > 12 ? "sky" : hero.layer,
      hero.pos.x,
      hero.pos.z,
      minutes,
    );
    this.music?.update(hero.layer, minutes);
  }
  follow(hero: Actor, dt: number, impact: number, travelling: boolean) {
    this.motion?.update(hero, dt, impact, travelling);
  }
}
export const audio = new GameAudio();
