import { checkVisit, quests, trackedStage } from "./quests";
import { royalVisit } from "./regions/crown/visit";
import { royalSites } from "./royalSites";
import type { GameClock } from "../environment/clock";
import type { Orbit } from "../camera/orbit";
import { court, king, trials, shrine, lodge, yard } from "./royalRoad";
import { free } from "../physics/move";
import { shopAt } from "./buildings/dimensions";
import * as T from "three";
import type { Actor } from "../characters/controller";
import {
  chapter,
  chapterName,
  finished,
  guardian,
  insideHollow,
  collapseSeconds,
  currentStage,
  targetSite,
  lessons,
  direction,
} from "./chapter";
import { heightAt } from "./layout";
import { trailArt } from "./trailArt";
import { audio } from "../audio/gameAudio";
export function adventure(
  scene: T.Scene,
  actors: Actor[],
  active: () => Actor,
  save: () => void,
  notify: (text: string) => void,
  clock: GameClock,
  orbit: Orbit,
  press: () => void,
) {
  const palace = royalVisit(scene, actors, active, save, notify, clock, orbit);
  const scenery: T.Object3D[] = [];
  const art = trailArt(scene, scenery);
  const note = document.createElement("div");
  note.className = "chapter-toast";
  note.hidden = true;
  document.body.append(note);
  const target = new T.Vector3(
    targetSite.x,
    heightAt(targetSite.x, targetSite.z) + 1.23,
    targetSite.z,
  );
  // Projectiles expect a ground point and add their own chest offset.
  const targetBase = target.clone().setY(heightAt(target.x, target.z));
  const royal = royalSites(scene);
  const prompt = document.createElement("button");
  prompt.className = "story-action";
  prompt.hidden = true;
  prompt.onclick = press;
  const caption = document.createElement("div");
  caption.className = "story-caption";
  caption.hidden = true;
  document.body.append(prompt, caption);
  let seconds = 0,
    elapsed = 0,
    bow = 0;
  const actions: Record<number, string> = {
    8: "請求試煉",
    12: "接受授勳",
    13: "參拜",
    14: "借宿一晚",
  };
  function nearAction() {
    const a = active(),
      stage = currentStage();
    return (
      actions[chapter.step] &&
      a.layer === "surface" &&
      !a.airborne &&
      !a.afloat &&
      !a.onCloud &&
      !a.sleeping &&
      !a.combat.busy &&
      !bow &&
      Math.hypot(a.pos.x - stage.x, a.pos.z - stage.z) <
        (chapter.step === 13 ? 1.95 : 3.1)
    );
  }
  function placeParty(x: number, z: number, sideBySide = false) {
    const hero = active();
    const friends = actors.filter(
      (a) =>
        a !== hero &&
        a.layer === "surface" &&
        !a.onCloud &&
        !a.sleeping &&
        !a.airborne &&
        !a.afloat &&
        !shopAt(a.pos.x, a.pos.z),
    );
    const spacing = sideBySide ? 1.64 : 1.8;
    [hero, ...friends].forEach((a, i) => {
      const u = x + (i === 0 ? 0 : i === 1 ? -spacing : spacing),
        v = z + (i && !sideBySide ? 0.61 : 0);
      if (!free(u, v, [])) return;
      a.ground();
      a.pos.set(u, heightAt(u, v), v);
      a.model.root.rotation.y = Math.PI;
    });
    orbit.yaw = 0;
    orbit.pitch = 0.33;
    orbit.zoom = 0.76;
  }
  function interact() {
    if (!bow && palace.interact()) return true;
    if (!nearAction()) return false;
    const a = active();
    a.ground();
    if (chapter.step === 8) placeParty(court.x, -252.4);
    if (chapter.step === 12) {
      audio.start();
      placeParty(king.x, -257.93, true);
      bow = 2.3;
    }
    if (chapter.step === 13) {
      bow = 2.3;
      placeParty(shrine.x, -108.5, true);
      audio.journey();
    }
    if (chapter.step === 14) {
      placeParty(lodge.x, -95);
      clock.restore(20 * 60 + 30, clock.pinned);
    }
    advance();
    return true;
  }
  // Friends meet at the story stops. Do not pull a sleeping, airborne or
  // indoor friend out of their own activity or into an occupied position.
  function gather() {
    const hero = active();
    const friends = actors.filter((a) => a !== hero && a.layer === "surface");
    friends.forEach((a, index) => {
      if (
        a.magic ||
        a.onCloud ||
        a.airborne ||
        a.afloat ||
        a.sleeping ||
        a.sitting ||
        shopAt(a.pos.x, a.pos.z)
      )
        return;
      const others = actors
        .filter((b) => b !== a && b.layer === "surface")
        .map((b) => b.pos);
      for (let i = 0; i < 24; i++) {
        const angle = (index ? 1 : -1) * (1.21 + i * 0.24);
        const x = hero.pos.x + 2.5 * Math.sin(angle),
          z = hero.pos.z - 2.5 * Math.cos(angle);
        const y = heightAt(x, z);
        if (
          !free(x, z, others) ||
          shopAt(x, z) ||
          Math.abs(y - hero.pos.y) > 0.68
        )
          continue;
        a.pos.set(x, y, z);
        a.velocity.setScalar(0);
        a.model.root.rotation.y = Math.atan2(hero.pos.x - x, hero.pos.z - z);
        a.wave = 1.6;
        break;
      }
    });
  }
  function advance() {
    chapter.step++;
    elapsed = 0;
    prompt.hidden = true;
    if (chapter.step === 16) {
      clock.restore(7, clock.pinned);
      placeParty(yard.x, -94.4);
    }
    if (chapter.step === 18) {
      placeParty(yard.x, -94.4);
      orbit.pitch = 0.29;
      orbit.zoom = 0.7;
    }
    if (chapter.step === 19) {
      clock.restore(6 * 60 + 20, clock.pinned);
      placeParty(lodge.x, -95);
      audio.start();
    }
    if ([9, 10, 11, 13, 16, 19].includes(chapter.step))
      for (const a of actors) a.vitals.restore();
    if ([1, 4, 6, 8].includes(chapter.step)) gather();
    if (chapter.step === 6) active().vitals.restore();
    const stage = currentStage();
    note.innerHTML =
      "<b>" +
      chapterName() +
      "　" +
      stage.title +
      "</b><div>" +
      stage.text +
      "</div><small>" +
      stage.goal +
      "</small>";
    seconds =
      trials.some((t) => t.step === chapter.step) ||
      [15, 18].includes(chapter.step)
        ? 0
        : 8;
    note.hidden = false;
    audio.select();
    save();
  }
  function lessonAim(a: Actor) {
    if (
      chapter.step < 1 ||
      chapter.step > 3 ||
      a.layer !== "surface" ||
      a.onCloud ||
      a.pos.distanceToSquared(target) > 9 ** 2 ||
      a.pos.z < target.z
    )
      return;
    a.model.root.rotation.y = Math.atan2(
      target.x - a.pos.x,
      target.z - a.pos.z,
    );
    return targetBase;
  }
  function lesson(
    from: T.Vector3,
    to: T.Vector3,
    radius: number,
    course: number,
  ) {
    if (
      chapter.step < 1 ||
      chapter.step > 3 ||
      active().onCloud ||
      active().layer !== "surface"
    )
      return false;
    if (
      new T.Line3(from, to)
        .closestPointToPoint(target, true, new T.Vector3())
        .distanceTo(target) >
      radius + 0.85
    )
      return false;
    if (course === chapter.step) advance();
    else notify("這一課請練習" + lessons[chapter.step - 1]);
    return true;
  }
  const tracker = document.createElement("div");
  const bossBar = document.createElement("div");
  bossBar.className = "chapter-track guardian-health";
  bossBar.hidden = true;
  const hp = document.createElement("progress");
  const bossLabel = document.createElement("span");
  bossBar.append(bossLabel, hp);
  document.body.append(bossBar);
  tracker.className = "chapter-track";
  tracker.hidden = true;
  document.body.append(tracker);
  return {
    interact,
    scenery: [...royal.scenery, ...scenery],
    get lodging() {
      return chapter.step === 15;
    },
    get busy() {
      return palace.busy || !!bow || chapter.step === 15 || chapter.step === 18;
    },
    get diningPad() {
      return palace.diningPad;
    },
    camera: palace.camera,
    pose() {
      palace.pose();
      if (bow > 0) {
        const angle = Math.sin((bow * Math.PI) / 2.3);
        for (const a of actors) {
          if (a.layer !== "surface" || a.pos.distanceTo(active().pos) > 2.5)
            continue;
          a.model.body.rotation.x += angle * 0.59;
          a.model.head.rotation.x += angle * 0.16;
        }
      }
    },
    won(step: number) {
      if (chapter.step === step && trials.some((t) => t.step === step))
        advance();
    },
    slash(from: T.Vector3, to: T.Vector3, r: number) {
      const hand = active().model.wardrobe.current.hand;
      return lesson(
        from,
        to,
        r,
        hand === "longSword" || hand === "sword" ? 1 : 0,
      );
    },
    lessonAim,
    lesson,
    victory() {
      if (chapter.step !== 6) return;
      chapter.collapse = collapseSeconds;
      for (const a of actors)
        if (!a.wallet.count("roseWhip")) a.wallet.change("roseWhip", 1);
      advance();
    },
    tick(
      time: number,
      dt: number,
      playing: boolean,
      boss?: { name: string; hp: number; at: T.Vector3 },
    ) {
      const hero = active(),
        { x, z } = hero.pos;
      const surface = hero.layer === "surface" && !hero.onCloud;
      const visible = playing && surface;
      palace.tick(visible ? dt : 0);
      if (visible) chapter.collapse = Math.max(0, chapter.collapse - dt);
      if (visible) {
        const before = elapsed;
        elapsed += dt;
        if (chapter.step === 14 && bow > 1.32 && bow - dt <= 1.32)
          audio.journey("wait");
        bow = Math.max(0, bow - dt);
        if (chapter.step === 15 && before < 2.2 && elapsed >= 2.2)
          audio.journey("wait");
        if (chapter.step === 15 && elapsed >= 4.7) advance();
        if (chapter.step === 18) {
          if (before < 1.75 && elapsed >= 1.75) {
            audio.portal("open");
            hero.vitals.restore();
          }
          if (elapsed >= 5.6) advance();
        }
      }
      art(time, hero.pos, surface);
      royal.animate(time, hero.pos, surface, elapsed, bow);
      const intro =
        elapsed < 3.3 &&
        trials.some(
          (t) =>
            t.step === chapter.step && Math.hypot(x - t.at.x, z - t.at.z) < 12,
        );
      caption.hidden = !visible || (!intro && ![15, 18].includes(chapter.step));
      if (!caption.hidden) {
        const line = intro
          ? currentStage().text
          : chapter.step === 15
            ? elapsed < 2.2
              ? "聽楓宿　·　夜深了，紙門後的燈一盞盞熄滅。"
              : "叮……第三聲鈴響了。窗外那盞燈，怎麼長出了眼睛？"
            : elapsed < 1.75
              ? "狐影撲了過來，三人已無處可退。"
              : "小兔子「靠近我，別分開！」";
        if (caption.textContent !== line) caption.textContent = line;
      }
      const hint = bow ? "" : palace.hint();
      prompt.hidden = !visible || (!hint && !nearAction());
      if (!prompt.hidden) {
        const label =
          (hint ? "F 鍵 ／ △　" : "F 鍵　") + (hint || actions[chapter.step]);
        if (prompt.textContent !== label) prompt.textContent = label;
      }
      if (visible) {
        // Only the exit between the two stone banks opens the rest of the pass.
        if (
          chapter.step === 7 &&
          !chapter.crossed &&
          insideHollow(x, z) &&
          z <= guardian.z - 2.35
        ) {
          chapter.crossed = true;
          seconds = 0;
          notify("藤蔓退去了，沿薔薇古橋前往王城");
          save();
        }
        const stage = currentStage();
        if (
          "radius" in stage &&
          typeof stage.radius === "number" &&
          Math.hypot(x - stage.x, z - stage.z) <= stage.radius &&
          !hero.magic &&
          !hero.airborne
        )
          advance();
        const visit = !hero.airborne && !hero.magic && checkVisit(x, z);
        if (visit) {
          notify("支線完成・" + visit);
          audio.select();
          save();
        }
        seconds -= dt;
      }
      note.hidden =
        !visible ||
        seconds <= 0 ||
        (chapter.step === 13 && bow > 0) ||
        chapter.collapse > 0.4 ||
        (chapter.step === 6 &&
          Math.hypot(x - currentStage().x, z - currentStage().z) < 15);
      bossBar.hidden =
        !visible ||
        !boss ||
        !note.hidden ||
        (!intro && !caption.hidden) ||
        Math.hypot(x - boss.at.x, z - boss.at.z) > 14;
      if (!bossBar.hidden && boss) {
        hp.value = boss.hp;
        const opponent = trials.find((t) => t.step === chapter.step);
        const label = opponent
          ? opponent.name + "　·　" + opponent.move
          : boss.name;
        if (bossLabel.textContent !== label) bossLabel.textContent = label;
      }
      tracker.hidden =
        palace.busy ||
        !visible ||
        (finished() && !quests.tracked) ||
        bow > 0 ||
        !caption.hidden ||
        !note.hidden ||
        !bossBar.hidden;
      if (!tracker.hidden) {
        const task = trackedStage();
        const text =
          task.title + "　·　" + direction(x, z, task) + "　 Tab 鍵・任務";
        if (tracker.textContent !== text) tracker.textContent = text;
      }
    },
  };
}
