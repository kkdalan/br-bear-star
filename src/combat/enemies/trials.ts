import * as T from "three";
import { audio } from "../../audio/gameAudio";
import { group, shape } from "../../core/shapes";
import { chapter } from "../../world/chapter";
import { heightAt } from "../../world/layout";
import { trials, type Trial } from "../../world/royalRoad";
import { trialModel } from "../../world/royalModels";
import { clearLane } from "../core/lineOfSight";
import { damageReceiver } from "../core/damage";
import { safe, space } from "../core/ground";
import { heroReaction } from "../core/reaction";
import { canContact, contactDirection } from "./enemyAI";
import type { EnemySpawn } from "./types";

function challenger(spec: Trial): EnemySpawn {
  const { at, kind, wind, reach } = spec;
  const pounce = kind === "tiger" || kind === "fox";
  const ranged = kind === "cobra" || kind === "lamp";
  return {
    home: new T.Vector3(at.x, heightAt(at.x, at.z), at.z),
    create(scene, camera, home, phase, notify) {
      const root = group(scene),
        body = group(root);
      root.name = spec.name;
      const animate = trialModel(body, kind);
      const p = root.position,
        target = home.clone(),
        from = home.clone(),
        back = new T.Vector3();
      const hue =
        kind === "cobra"
          ? 0x94ff39
          : kind === "lamp"
            ? 0x9bcfff
            : kind === "fox"
              ? 0xff4c74
              : 0xffad35;
      const halo = new T.MeshBasicMaterial({
        color: hue,
        transparent: true,
        opacity: 0.9,
        side: T.DoubleSide,
        depthWrite: false,
      });
      const zone = group(scene);
      for (const r of [1, 0.86]) {
        const w = shape(
          zone,
          new T.RingGeometry(reach * r - 0.084, reach * r, 48),
          halo,
        );
        w.rotation.x = -Math.PI / 2;
        w.castShadow = false;
      }
      const sparks = new T.InstancedMesh(
        new T.OctahedronGeometry(0.13),
        halo,
        26,
      );
      zone.add(sparks);
      const tmp = new T.Object3D();
      const reaction = heroReaction(notify);
      let hp: number,
        reward: number,
        time = phase,
        wait: number,
        charging: number,
        effect: number,
        frozen: number;
      const enabled = () => chapter.step === spec.step;
      function reset() {
        hp = spec.hp;
        wait = 1.29;
        reward = charging = effect = frozen = 0;
        root.visible = zone.visible = false;
        p.copy(home);
        body.rotation.x = 0;
        reaction.reset();
      }
      reset();
      const { hit, blast } = damageReceiver({
        root,
        body,
        zones:
          kind === "lamp"
            ? [[1.32, 0.76]]
            : [
                [0.87, 0.76],
                [2, 0.87],
              ],
        recoil: new T.Vector3(),
        alive: () => enabled() && hp > 0,
        awake: () => true,
        onImpact(damage, contact) {
          hp = Math.max(0, hp - damage);
          if (contact && "freeze" in contact.attack)
            frozen = contact.attack.freeze * 0.45;
          if (!hp) {
            reward = spec.pay;
            zone.visible = false;
          }
        },
      });
      return {
        root,
        home,
        trialStep: spec.step,
        maxHP: spec.hp,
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
          return enabled() && hp > 0;
        },
        takeCoins() {
          const n = reward;
          reward = 0;
          return n;
        },
        aim(a) {
          a.model.root.rotation.y = Math.atan2(p.x - a.pos.x, p.z - a.pos.z);
        },
        tick(a, dt, others, chosen) {
          if (!enabled() || space(home, a.pos) > 16) {
            if (root.visible) reset();
            return;
          }
          root.visible = true;
          reaction.advance(dt);
          reaction.update(a, dt, others);
          time += dt;
          const d = space(p, a.pos);
          if (!charging)
            root.rotation.y = Math.atan2(a.pos.x - p.x, a.pos.z - p.z);
          if (!chosen || !hp || !clearLane(p, a.pos)) {
            charging = effect = 0;
            zone.visible = false;
            animate(time, false, 0, 0);
            return;
          }
          if (frozen > 0) {
            frozen -= dt;
            return;
          }
          const range = ranged ? 7 : pounce ? 5 : 2.75;
          const walking = !charging && !effect && d > range;
          if (walking) {
            const dest = p
              .clone()
              .lerp(
                a.pos,
                Math.min(1, (dt * (kind === "fox" ? 5.15 : 3.7)) / d),
              );
            if (safe(dest.x, dest.z, others))
              p.set(dest.x, heightAt(dest.x, dest.z), dest.z);
          }
          wait -= dt;
          if (wait <= 0 && !charging && d <= range + 0.1 && !reaction.immune) {
            charging = wind;
            from.copy(p);
            target.copy(kind === "lion" ? p : a.pos);
            target.y = heightAt(target.x, target.z);
            zone.position.copy(target);
            zone.position.y += 0.092;
            zone.visible = true;
            notify(spec.name + "・" + spec.move);
          }
          if (charging) {
            charging = Math.max(0, charging - dt);
            if (pounce && charging < 0.23) {
              const next = from
                .clone()
                .lerp(
                  target,
                  0.78 * T.MathUtils.smoothstep(0.23 - charging, 0, 0.23),
                );
              if (safe(next.x, next.z, others))
                p.set(next.x, heightAt(next.x, next.z), next.z);
            }
            if (!charging) {
              wait = kind === "fox" ? 0.81 : 1.12;
              effect = 0.51;
              audio.swing(1, 2);
              if (canContact(a, target, reach, 2) && clearLane(from, a.pos)) {
                contactDirection(back, a, from, target, p);
                const guard = a.guard.contact(a, back);
                if (guard === "parry") {
                  wait = 2.7;
                  audio.deflect(true);
                } else {
                  reaction.startHit(
                    a,
                    back,
                    kind === "lion",
                    guard === "block",
                    spec.power,
                  );
                  if (kind === "cobra" && guard !== "block")
                    a.vitals.exposeToPoison(a.ratings.immunity);
                }
              }
            }
          }
          effect = Math.max(0, effect - dt);
          const u = charging ? 1 - charging / wind : 1 - effect / 0.51;
          const strike = effect ? Math.sin(Math.PI * u) : 0;
          animate(time, walking, charging ? u : 0, strike);
          body.rotation.x = charging ? -0.19 * u : 0.3 * strike;
          if (pounce && charging > 0 && charging < 0.23)
            body.position.y += 0.74 * Math.sin((Math.PI * charging) / 0.23);
          zone.visible = !!(charging || effect);
          if (!zone.visible) return;
          halo.opacity = charging ? 0.6 + 0.34 * Math.sin(18 * time) : 1 - u;
          zone.scale.setScalar(charging ? 1 : 0.92 + 0.23 * u);
          for (let j = 0; j < sparks.count; j++) {
            const q = j * 2.4 + time * 2.3,
              r =
                reach *
                (charging ? 0.95 : 0.25 + 0.75 * u) *
                (1 - 0.13 * (j % 3));
            tmp.position.set(
              Math.sin(q) * r,
              charging
                ? 0.065 + 0.065 * Math.cos(q * 4)
                : strike * (0.58 + 0.47 * (j % 4)),
              Math.cos(q) * r,
            );
            tmp.rotation.set(time, q, 0);
            tmp.scale.setScalar(charging ? 0.48 : 1.3);
            tmp.updateMatrix();
            sparks.setMatrixAt(j, tmp.matrix);
          }
          sparks.instanceMatrix.needsUpdate = true;
        },
      };
    },
  };
}
export const trialSpawns = () => trials.map(challenger);
