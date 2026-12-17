import type { Actor } from "../characters/controller";
import type { Passage } from "../world/regions/types";
import { Mixer } from "./mixer";
import { Nature } from "./nature";
import { Motion } from "./motion";
import { Music } from "./music";
import {
  bell,
  cloth,
  dive,
  paddle,
  soaring,
  sparkle,
  splash,
  tap,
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
      if (
        target.closest("#welcome button, dialog button, #menu-button") &&
        !target.closest(".sound-levels, #island-map")
      )
        this.tap();
    };
    document.addEventListener("click", feedback, true);
    document.addEventListener("focusin", feedback);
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
  page() {
    this.mix?.play(turn, "ui", 0.77);
  }
  select() {
    this.mix?.play(sparkle, "ui", 0.61, 0.88);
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

  background(hero: Actor, minutes: number, paused: boolean) {
    const mix = this.mix;
    if (!mix || document.hidden) return;
    mix.pause(paused);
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
