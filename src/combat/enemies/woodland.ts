import { woodlandPacks } from "../../world/habitats";
import { bark } from "../../world/forestDetail";
import { sprays } from "../../world/botany/canopy";
import { groom } from "../../characters/groom";
import { whiskers, wingVeins, lichens } from "../../world/creatureDetail";
import { coat } from "../../characters/coat";
import { sequence } from "../../core/sequence";
const elderHeight = 4.3;
import * as T from "three";
import { group, ball, shape, line } from "../../core/shapes";

import { heightAt } from "../../world/layout";
import { guardian, chapter, gateClosed } from "../../world/chapter";
import { damageReceiver } from "../core/damage";
import { heroReaction } from "../core/reaction";
import { canContact } from "./enemyAI";
import { space, safe } from "../core/ground";
import type { EnemySpawn } from "./types";
import { audio } from "../../audio/gameAudio";

const species = {
  bee: { name: "荊棘毒蜂", hp: 45, pay: 65, reach: 1.6, speed: 3.1, power: 10 },
  wolf: { name: "惡狼", hp: 120, pay: 100, reach: 2, speed: 4.5, power: 16 },
  wood: {
    name: "枯木精",
    hp: 150,
    pay: 150,
    reach: 2.6,
    speed: 1.7,
    power: 18,
  },
  elder: {
    name: "千年神木妖",
    hp: 480,
    pay: 500,
    reach: 4.9,
    speed: 0,
    power: 22,
  },
};
type Kind = keyof typeof species;
function model(root: T.Group, kind: Kind) {
  const body = group(root),
    limbs: T.Group[] = [],
    wings: T.Group[] = [];
  const dark = 0x322135,
    cream = coat(0xffebc9);
  if (kind === "elder") return { body, wings, limbs };
  const tree = kind === "wood";
  if (tree) {
    shape(body, new T.CylinderGeometry(0.56, 0.76, 1.6, 13), bark, 0, 0.85);
    for (let i = 0; i < 11; i++) {
      const a = i * 2.4;
      line(
        body,
        bark,
        0.092,
        [0.94 * Math.cos(a), 0.06, 0.94 * Math.sin(a)],
        [0.67 * Math.cos(a), 0.43, 0.67 * Math.sin(a)],
        [0.53 * Math.cos(a), 1.6, 0.53 * Math.sin(a)],
      );
      ball(
        body,
        i % 2 ? 0x46673b : 0x739742,
        0.6 * Math.cos(a),
        1.76 + 0.18 * Math.sin(i * 4),
        0.52 * Math.sin(a),
        0.48,
        0.38,
        0.46,
      );
    }
    lichens(body, 0.32, 0.64, 0.63, 0.48);
    lichens(body, -0.42, 0.35, 0.59, 0.4);
    const rand = sequence(422);
    const crown = sprays(body, 104),
      o = new T.Object3D();
    for (let j = 0; j < crown.count; j++) {
      const a = j * 2.4,
        r = Math.sqrt(rand()) * 0.93;
      o.position.set(
        r * Math.cos(a),
        1.77 + 0.47 * rand() + 0.23 * (1 - r),
        r * 0.87 * Math.sin(a),
      );
      o.rotation.set(rand() * 2.1 - 1.05, a, rand() * 2.8 - 1.4);
      o.scale.setScalar(0.39 + rand() * 0.47);
      o.updateMatrix();
      crown.setMatrixAt(j, o.matrix);
      crown.setColorAt(
        j,
        new T.Color().setHSL(0.18 + rand() * 0.08, 0.36, 0.72 + rand() * 0.22),
      );
    }
    for (const s of [-1, 1]) {
      const arm = group(body, 0.57 * s, 1.23);
      limbs.push(arm);
      line(
        arm,
        bark,
        0.16,
        [0, 0, 0],
        [s * 0.42, -0.26, 0],
        [s * 0.7, 0.08, 0.37],
      );
      for (let i = 0; i < 3; i++)
        line(
          arm,
          bark,
          0.066,
          [s * 0.65, 0, 0.33],
          [s * (0.66 + 0.14 * i), 0.24, 0.39],
          [s * (0.6 + 0.2 * i), 0.48, 0.48],
        );
      line(
        body,
        bark,
        0.096,
        [s * 0.33, 1.5, 0],
        [s * 0.83, 2, 0],
        [s * 0.92, 2.54, 0],
      );
      ball(body, 0x8aad44, s * 1.05, 2.41, 0, 0.29, 0.1, 0.13).rotation.z =
        0.5 * s;
      ball(body, dark, s * 0.25, 1.13, 0.65, 0.195, 0.146, 0.09);
      ball(
        body,
        new T.MeshBasicMaterial({ color: 0xffce42 }),
        s * 0.25,
        1.13,
        0.724,
        0.11,
        0.09,
        0.04,
      );
      ball(body, 0x381222, s * 0.25, 1.13, 0.757, 0.039, 0.078, 0.015);
      ball(body, 0xffedb2, s * 0.234, 1.17, 0.776, 0.017);
      ball(body, bark, s * 0.26, 1.31, 0.71, 0.29, 0.072, 0.08).rotation.z =
        0.37 * s;
    }
    ball(body, 0x462423, 0, 0.72, 0.75, 0.16, 0.083, 0.04);
  } else if (kind === "wolf") {
    const fur = coat(0x555569);
    whiskers(body, 1.073, 1.178);
    ball(body, fur, 0, 0.8, -0.23, 0.5, 0.52, 0.91);
    ball(body, cream, 0, 0.83, 0.26, 0.48, 0.52, 0.51);
    groom(ball(body, fur, 0, 1.25, 0.45, 0.604, 0.54, 0.6), 7400, 0.081, false);
    groom(
      ball(body, fur, 0, 1.05, -0.14, 0.541, 0.51, 0.59),
      4200,
      0.136,
      false,
    );
    ball(body, cream, 0, 1.1, 1.11, 0.314, 0.18, 0.49);
    ball(body, 0x341721, 0, 0.934, 1.18, 0.295, 0.105, 0.38);
    ball(body, fur, 0, 0.82, 1.116, 0.254, 0.105, 0.4);
    for (const s of [-1, 1])
      for (let j = 0; j < 4; j++)
        shape(
          body,
          new T.ConeGeometry(0.034, 0.11, 7),
          cream,
          s * (0.246 - 0.014 * j),
          0.927,
          1.1 + j * 0.088,
        ).rotation.z = Math.PI;
    ball(body, dark, 0, 1.16, 1.54, 0.16, 0.11, 0.1);
    const brush = ball(body, fur, 0, 1, -1.19, 0.24, 0.27, 0.68);
    brush.rotation.x = 0.67;
    groom(brush, 3100, 0.126, false);
    ball(body, cream, 0, 1.38, -1.63, 0.18, 0.2, 0.31).rotation.x = 0.65;
    for (const s of [-1, 1]) {
      shape(
        body,
        new T.ConeGeometry(0.27, 0.64, 10),
        fur,
        s * 0.43,
        1.82,
        0.45,
      ).rotation.z = -s * 0.25;
      shape(
        body,
        new T.ConeGeometry(0.14, 0.35, 8),
        0xbf7c85,
        s * 0.45,
        1.88,
        0.57,
      ).rotation.z = -s * 0.25;
      ball(body, 0xfff3c6, s * 0.244, 1.443, 1.084, 0.021);
      for (let j = 0; j < 3; j++) {
        const lock = shape(
          body,
          new T.ConeGeometry(0.16, 0.48, 8),
          j === 2 ? cream : fur,
          s * (0.52 - j * 0.04),
          1.27 - j * 0.14,
          0.61,
        );
        lock.rotation.z = s * 2.42;
      }
      ball(
        body,
        0xffbf41,
        s * 0.28,
        1.39,
        0.985,
        0.135,
        0.081,
        0.075,
      ).rotation.z = s * 0.41;
      ball(body, dark, s * 0.27, 1.4, 1.044, 0.067, 0.1, 0.044);
      ball(body, dark, s * 0.3, 1.485, 0.975, 0.235, 0.057, 0.08).rotation.z =
        s * 0.38;
      shape(
        body,
        new T.ConeGeometry(0.064, 0.18, 8),
        cream,
        s * 0.21,
        0.896,
        1.357,
      ).rotation.z = Math.PI;
      for (const z of [-0.72, 0.25]) {
        const leg = group(body, s * 0.32, 0.66, z);
        limbs.push(leg);
        ball(leg, fur, 0, -0.26, 0, 0.157, 0.34, 0.17);
        ball(leg, cream, 0, -0.53, 0.055, 0.183, 0.13, 0.23);
      }
    }
  } else {
    groom(
      ball(body, coat(0xe89a22), 0, 0, 0, 0.53, 0.51, 0.72),
      3400,
      0.056,
      false,
    );
    for (const z of [-0.34, 0.04])
      ball(body, dark, 0, 0, z, 0.545, 0.525, 0.13);
    ball(body, 0xffc740, 0, 0, 0.5, 0.49, 0.44, 0.34);
    shape(
      body,
      new T.ConeGeometry(0.14, 0.56, 10),
      dark,
      0,
      0,
      -0.89,
    ).rotation.x = -Math.PI / 2;
    const glass = new T.MeshStandardMaterial({
      color: 0xbefaff,
      transparent: true,
      opacity: 0.66,
    });
    for (const s of [-1, 1]) {
      ball(body, dark, s * 0.2, 0.035, 0.81, 0.094, 0.127, 0.062);
      ball(body, cream, s * 0.21, 0.084, 0.858, 0.032);
      line(
        body,
        dark,
        0.026,
        [s * 0.14, 0.28, 0.5],
        [s * 0.25, 0.6, 0.58],
        [s * 0.32, 0.65, 0.65],
      );
      ball(body, 0xff7742, s * 0.32, 0.65, 0.65, 0.074);
      const wing = group(body, s * 0.25, 0.33);
      wings.push(wing);
      wingVeins(wing, s);
      for (let j = -1; j <= 1; j++) {
        const z = j * 0.295;
        line(
          body,
          dark,
          0.024,
          [s * 0.28, -0.28, z],
          [s * 0.49, -0.57, z - 0.05],
          [s * 0.44, -0.74, z - 0.23],
        );
      }
      ball(wing, glass, s * 0.47, 0.04, -0.1, 0.58, 0.069, 0.28);
    }
  }
  return { body, wings, limbs };
}

function spawn(kind: Kind, x: number, z: number): EnemySpawn {
  const home = new T.Vector3(x, heightAt(x, z), z),
    spec = species[kind],
    boss = kind === "elder";
  return {
    home,
    create(scene, camera, home, phase, notify) {
      const root = group(scene);
      root.name = spec.name;
      root.position.copy(home);
      const { body, wings, limbs } = model(root, kind);
      const bar = group(root, 0, boss ? 8.4 : 2.86);
      const width = boss ? 4.7 : 1.68;
      shape(bar, new T.BoxGeometry(width + 0.08, 0.19, 0.06), 0x492532);
      const meter = shape(
        bar,
        new T.BoxGeometry(width, 0.117, 0.07),
        new T.MeshBasicMaterial({ color: 0xf64768 }),
        0,
        0,
        0.035,
      );
      const warn = shape(
        scene,
        new T.RingGeometry(0.91, 1, 48),
        new T.MeshBasicMaterial({
          color: 0xff4528,
          side: T.DoubleSide,
          transparent: true,
          opacity: 0.74,
          depthWrite: false,
        }),
      );
      warn.rotation.x = -Math.PI / 2;
      const ring = warn.geometry.getAttribute("position");
      const brambles = group(scene);
      brambles.visible = false;
      if (boss || kind === "wood")
        for (let i = 0; i < 12; i++) {
          const a = (i * Math.PI) / 6;
          shape(
            brambles,
            new T.ConeGeometry(0.14, 1.65, 7),
            i % 2 ? 0x712443 : 0x543029,
            Math.cos(a) * 0.8,
            0,
            Math.sin(a) * 0.8,
          );
        }
      let erupt = 0;
      function warnAt(center: T.Vector3, r: number) {
        warn.position.copy(center);
        warn.scale.set(r, r, 1);
        for (let i = 0; i < ring.count; i++) {
          const x = center.x + ring.getX(i) * r,
            z = center.z - ring.getY(i) * r;
          ring.setZ(i, heightAt(x, z) + 0.08 - center.y);
        }
        ring.needsUpdate = true;
        warn.visible = true;
      }
      warn.visible = false;
      warn.castShadow = false;
      const p = root.position,
        aimPoint = home.clone(),
        back = new T.Vector3(),
        recoil = new T.Vector3();
      const reaction = heroReaction(notify);
      let hp = spec.hp,
        reward = 0,
        time = phase,
        wind = 0,
        delay = 0.4,
        dead = 0,
        turn = 0,
        range = 0,
        freeze = 0;
      const enabled = () => (boss ? gateClosed() : chapter.step >= 5);
      function reset() {
        root.visible = warn.visible = brambles.visible = false;
        erupt = 0;
        reaction.reset();
        p.copy(home);
        body.position.z = body.rotation.x = 0;
        hp = spec.hp;
        dead = wind = reward = turn = freeze = 0;
        delay = 0.45;
        if (boss) body.scale.set(3.25, elderHeight, 3.25);
        else body.scale.setScalar(1);
      }
      reset();
      const { hit, blast } = damageReceiver({
        root,
        body,
        zones: boss
          ? [
              [0.29, 2.78],
              [0.84, 2.55],
            ]
          : kind === "bee"
            ? [[0, 0.58]]
            : [[1, 0.77]],
        alive: () => hp > 0 && enabled(),
        awake: () => true,
        recoil,
        onImpact(damage, contact) {
          const fire = contact?.attack.id === "fire";
          hp = Math.max(
            0,
            hp - damage * (fire && (boss || kind === "wood") ? 1.5 : 1),
          );
          if (contact && "freeze" in contact.attack)
            freeze = contact.attack.freeze * (boss ? 0.35 : 1);
          if (!hp) {
            reward = spec.pay;
            warn.visible = false;
            wind = 0;
          }
        },
      });
      return {
        root,
        guardian: boss,
        maxHP: spec.hp,
        home,
        hit,
        blast,
        reset,
        release: reaction.clear,
        get locked() {
          return reaction.locked;
        },
        get hp() {
          return hp;
        },
        get targetable() {
          return hp > 0 && enabled();
        },
        takeCoins() {
          const n = reward;
          reward = 0;
          return n;
        },
        aim(a) {
          if (space(p, a.pos) < 6)
            a.model.root.rotation.y = Math.atan2(p.x - a.pos.x, p.z - a.pos.z);
        },
        tick(a, dt, others, chosen, visibility) {
          if (!enabled() || space(home, a.pos) > visibility) {
            if (root.visible || reaction.locked) reset();
            return;
          }
          reaction.advance(dt);
          reaction.update(a, dt, others);
          time += dt;
          if (erupt > 0) {
            erupt = Math.max(0, erupt - dt);
            brambles.visible = erupt > 0;
            const h = Math.sin((Math.PI * erupt) / 0.42);
            brambles.scale.set(range, h, range);
            body.position.z =
              kind === "wolf" ? h * 0.65 : kind === "bee" ? h * 0.35 : 0;
          }
          if (!hp) {
            dead += dt;
            if (!boss) body.scale.setScalar(Math.max(0, 1 - dead * 2));
            root.visible = dead < 0.5;
            if (dead > 18 && space(a.pos, home) > 6) reset();
            return;
          }
          root.visible = true;
          bar.visible = !boss && (chosen || hp < spec.hp);
          meter.scale.x = hp / spec.hp;
          meter.position.x = width * (meter.scale.x - 1) * 0.5;
          const d = space(p, a.pos);
          const face = Math.atan2(a.pos.x - p.x, a.pos.z - p.z);
          if (!wind) root.rotation.y = face;
          bar.quaternion
            .copy(root.quaternion)
            .invert()
            .multiply(camera.quaternion);
          if (freeze > 0) {
            freeze -= dt;
            return;
          }
          wings.forEach(
            (w, i) =>
              (w.rotation.z =
                (i ? 1 : -1) * (0.33 + 0.59 * Math.sin(time * 42))),
          );
          body.position.y =
            kind === "bee"
              ? 1.23 + 0.15 * Math.sin(6 * time)
              : kind === "wolf"
                ? 0.36 * Math.sin((Math.PI * erupt) / 0.42)
                : 0.026 * Math.sin(time * 4);
          const pursuing = chosen && d > spec.reach * 0.8 && !boss && !wind;
          limbs.forEach(
            (l, i) =>
              (l.rotation.x =
                kind === "wolf"
                  ? pursuing
                    ? 0.47 * Math.sin(time * 13) * ([0, 3].includes(i) ? 1 : -1)
                    : 0
                  : wind
                    ? -0.96
                    : Math.sin(time * 3 + i) * 0.15),
          );
          if (pursuing) {
            const step = Math.min(spec.speed * dt, d - 0.8),
              nx = p.x + Math.sin(face) * step,
              nz = p.z + Math.cos(face) * step;
            if (safe(nx, nz, others)) p.set(nx, heightAt(nx, nz), nz);
          }
          if (!chosen) {
            body.rotation.x = 0;
            wind = 0;
            warn.visible = false;
            return;
          }
          delay -= dt;
          if (
            !wind &&
            delay <= 0 &&
            !reaction.immune &&
            (boss || d < spec.reach * 0.98)
          ) {
            turn++;
            // The opening sweep introduces the warning circle before roots start tracking.
            const slam =
              boss && (turn === 1 || (d < spec.reach && turn % 2 === 1));
            aimPoint.copy(slam || !boss ? p : a.pos);
            range = slam ? spec.reach : boss ? 1.72 : spec.reach;
            wind = boss
              ? hp > 240
                ? 1.18
                : 0.86
              : kind === "wolf"
                ? 0.39
                : 0.68;
            warnAt(aimPoint, range);
            if (boss)
              notify(
                slam ? "千年神木妖・退開，樹根橫掃！" : "荊棘突刺・離開紅圈！",
              );
          }
          if (wind > 0) {
            wind = Math.max(0, wind - dt);
            body.rotation.x = -0.22 * Math.sin(wind * 3);
            if (!wind) {
              warn.visible = false;
              delay = boss ? 0.88 : kind === "wolf" ? 0.66 : 0.8;
              erupt = 0.42;
              brambles.position.copy(aimPoint);
              audio.swing(1, 2);
              if (canContact(a, aimPoint, range, boss ? 2.8 : 1)) {
                back.subVectors(a.pos, p).setY(0).normalize();
                const guard = a.guard.contact(a, back);
                if (guard === "parry") {
                  delay = 2;
                  audio.deflect(true);
                  return;
                }
                // Only the trunk sweep knocks the hero down. Root strikes stagger
                // without chaining another knockdown before the hero can counter.
                reaction.startHit(
                  a,
                  back,
                  boss && range === spec.reach,
                  guard === "block",
                  spec.power,
                );
                if (kind === "bee" && guard !== "block")
                  a.vitals.exposeToPoison(a.ratings.immunity);
              }
            }
          }
        },
      };
    },
  };
}
export function forestSpawns() {
  return [
    ...woodlandPacks.flatMap(({ kind, sites }) =>
      sites.map(([x, z]) => spawn(kind, x, z)),
    ),
    spawn("elder", guardian.x, guardian.z),
  ];
}
