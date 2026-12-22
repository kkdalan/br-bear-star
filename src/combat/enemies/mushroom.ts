import * as T from "three";
import type { Actor } from "../../characters/controller";
import { audio } from "../../audio/gameAudio";

import { parryFlash } from "../defense/parryFlash";
import { damageReceiver } from "../core/damage";
import { impactEffects, stunDuration } from "../core/statusEffects";
import { heroReaction } from "../core/reaction";
import { safe, space, applyRecoil, projectStep } from "../core/ground";
import { canContact, contactDirection, trackCharge } from "./enemyAI";
import { mushroomView, type MushroomState as State } from "./mushroomView";
const { smoothstep: S, clamp } = T.MathUtils;
const full = 56;
const coinReward = 50;
export function mushroom(
  scene: T.Scene,
  _camera: T.Camera,
  home: T.Vector3,
  phase: number,
  notify: (text: string) => void,
  practice = false,
) {
  const { root, bounce, draw, healthBar } = mushroomView(scene, practice, full);
  const reaction = heroReaction(notify);
  const p = root.position.copy(home);
  const start = p.clone(),
    goal = p.clone(),
    recoil = new T.Vector3(),
    direction = new T.Vector3();
  let coins = 0;
  let state: State = "idle",
    age = phase,
    time = phase,
    hp = full,
    turn = 0,
    heavy = false,
    connected = false,
    leap = 0,
    flash = 2,
    awake = false;
  const back = new T.Vector3();
  const sparks = parryFlash(scene);
  let reboundTime = 0,
    reboundHeight = 0;
  // Save the contact direction. Turning or stepping away after a parry must
  // not change which way the mushroom flies.
  function rebound(distance: number, duration: number) {
    recoil.copy(back).multiplyScalar(-distance);
    reboundTime = duration;
    reboundHeight = leap;
    root.rotation.y = Math.atan2(back.x, back.z);
  }
  function enter(next: State) {
    reboundTime = 0;
    state = next;
    age = 0;
  }
  function reset() {
    sparks.hide();
    reaction.reset();
    parried = false;
    blocked = false;
    awake = false;
    heavy = false;
    leap = turn = 0;
    coins = 0;
    hp = full;
    flash = 2;
    root.visible = false;
    p.copy(home);
    enter("idle");
    age = phase;
  }
  function aim(hero: Actor) {
    if (root.visible && hp > 0 && space(p, hero.pos) < 4.75)
      hero.model.root.rotation.y = Math.atan2(
        p.x - hero.pos.x,
        p.z - hero.pos.z,
      );
  }

  let blocked = false,
    parried = false;
  let effects = impactEffects();
  const { hit, blast } = damageReceiver({
    root,
    body: bounce,
    recoil,
    // The first zone is also the centre for explosion falloff.
    zones: [
      [1.35, 0.65],
      [0.54, 0.47],
    ],
    alive: () => hp > 0,
    awake: () => practice || awake,
    onImpact(damage, contact) {
      effects = impactEffects(contact);
      parried = false;
      hp = Math.max(0, hp - damage);
      if (!hp && !practice) coins = coinReward;
      flash = 0;
      enter(hp ? "stun" : "down");
    },
  });
  function collide(a: Actor) {
    connected = true;

    contactDirection(back, a, p, goal, start);
    const defense = a.guard.contact(a, back);
    blocked = defense === "block";
    parried = defense === "parry";
    if (parried) {
      flash = 0;
      notify("精準格擋！　X 反擊");
      sparks.fire(a.pos, back);
      sparks.tick(0);
      audio.deflect(true);
      enter("stun");
      rebound(heavy ? 2.25 : 1.85, heavy ? 0.39 : 0.33);
      return;
    }

    reaction.startHit(a, back, heavy, blocked, heavy ? 18 : 8);
    if (heavy && !blocked && !practice && a.vitals.hp > 0) {
      if (!a.vitals.exposeToPoison(a.ratings.immunity)) notify("抵抗中毒");
    }
    // Rebound away from the player. One leap can deal damage only once.
    enter("rest");
    if (blocked) rebound(heavy ? 1.25 : 0.95, 0.26);
    else recoil.copy(back).multiplyScalar(-0.45);
  }
  function challenge(a: Actor, strong: boolean) {
    if (!hp || reaction.locked || state === "jump" || state === "windup")
      return false;
    heavy = strong;
    leap = 0;
    start.copy(p);
    goal.copy(a.pos);
    goal.y = 0;
    root.rotation.y = Math.atan2(goal.x - p.x, goal.z - p.z);
    audio.mushroom(true, heavy);
    enter("windup");
    return true;
  }
  function tick(
    a: Actor,
    dt: number,
    others: readonly T.Vector3[],
    chosen: boolean,
    visibility = 25,
  ) {
    const away = space(home, a.pos);
    if (a.layer !== "surface" || a.onCloud || away > visibility) {
      if (root.visible || awake || reaction.locked) reset();
      return;
    }
    sparks.tick(dt);
    time += dt;
    age += dt;
    flash += dt;

    reaction.advance(dt);
    const grounded = !a.airborne && !a.afloat;
    if (awake && !chosen && state !== "down") {
      start.copy(p);
      enter("retreat");
      turn = 0;
      hp = full;
    }
    if (chosen && !awake && !practice && state !== "down") {
      // Spring from the grass towards the approach, but leave room for the first bump.
      start.copy(p);
      const v = direction.subVectors(a.pos, p).setY(0);
      v.clampLength(0, clamp(v.length() - 2.28, 0, 2.06));

      projectStep(start, goal, v, 8, others);
      enter("emerge");
      audio.mushroom(false, false);
    }
    awake = chosen;
    if (state === "down") {
      if (effects.blasted && age < 0.46) {
        applyRecoil(p, recoil, age, reboundTime, dt);
        leap = Math.sin((Math.PI * age) / 0.46) * 1.22;
      }
      if (age > 13 && away > 3) {
        reset();
        return;
      }
    } else if (state === "retreat") {
      const t = clamp(age / 0.61, 0, 1);
      p.lerpVectors(start, home, S(t, 0, 1));
      leap = 4 * t * (1 - t) * 0.65;
      if (t >= 1) enter("idle");
    } else if (state === "emerge") {
      const t = clamp(age / 0.47, 0, 1);
      p.lerpVectors(start, goal, t);
      root.rotation.y = Math.atan2(a.pos.x - p.x, a.pos.z - p.z);
      leap = 4 * t * (1 - t) * 0.61;
      if (t >= 1) challenge(a, false);
    } else if (state === "idle") {
      const u = clamp(((age + phase) % 0.87) / 0.66, 0, 1);
      leap = practice ? 4 * u * (1 - u) * 0.32 : 0;
      if (practice) p.lerp(home, 1 - Math.exp(-dt * 5));
      if (!practice && awake && grounded) challenge(a, turn % 2 === 1);
    } else if (state === "windup") {
      leap = 0;
      // Track through the crouch, then commit. A late sidestep can evade the charge.
      const wait = heavy ? 0.9 : 0.38;

      trackCharge(goal, a, age, wait, heavy ? 0.23 : 0.13);
      const yaw = Math.atan2(goal.x - start.x, goal.z - start.z);
      root.rotation.y = yaw;
      const load = S(age, 0, wait * 0.85) * (heavy ? 0.67 : 0.22);
      const bx = start.x - load * Math.sin(yaw),
        bz = start.z - load * Math.cos(yaw);
      if (safe(bx, bz, [])) p.set(bx, 0, bz);
      if (age > wait) {
        start.copy(p);
        const delta = goal
          .clone()
          .sub(start)
          .setY(0)
          .clampLength(0, heavy ? 6.3 : 2.55);

        projectStep(start, goal, delta, 24, []);
        connected = false;
        turn++;
        audio.mushroom(false, heavy);
        enter("jump");
      }
    } else if (state === "jump") {
      const u = Math.min(1, age / (heavy ? 0.27 : 0.32));
      p.lerpVectors(start, goal, u);
      leap = 4 * u * (1 - u) * (heavy ? 0.32 : 0.21);

      if (!connected && !reaction.immune && canContact(a, p, 1.16, 0.79))
        collide(a);
      else if (u === 1) {
        recoil.setScalar(0);
        enter("rest");
      }
    } else {
      applyRecoil(p, recoil, age, reboundTime, dt);
      if (!reboundTime) leap = Math.max(0, leap - dt * 4.2);
      if (
        age >
        (state === "stun"
          ? stunDuration(parried, effects.freeze)
          : practice
            ? heavy
              ? 1.12
              : 0.75
            : heavy
              ? 0.84
              : 0.66)
      ) {
        if (!practice && awake && grounded) challenge(a, turn % 2 === 1);
        else enter("idle");
      }
    }

    reaction.update(a, dt, others);
    const flight = reboundTime ? Math.min(1, age / reboundTime) : 1;
    const arc = 4 * flight * (1 - flight);
    const landing = reboundTime
      ? Math.sin(Math.PI * clamp((age - reboundTime) / 0.145, 0, 1))
      : 0;
    if (reboundTime) {
      leap =
        reboundHeight * (1 - flight) +
        arc * (parried ? (heavy ? 0.63 : 0.48) : 0.22);
    }

    draw({
      state,
      age,
      time,
      hp,
      heavy,
      leap,
      flash,
      awake,
      parried,
      frozen: !!effects.freeze,
      reboundTime,
      landing,
      arc,
    });
  }
  return {
    healthBar,
    aim,
    blast,
    challenge,
    hit,
    tick,
    reset,
    home,

    release: reaction.clear,
    takeCoins() {
      const reward = coins;
      coins = 0;
      return reward;
    },
    get targetable() {
      return hp > 0 && state !== "retreat";
    },
    get cue() {
      return (
        (state === "windup" && age >= (heavy ? 0.84 : 0.34)) || state === "jump"
      );
    },
    get locked() {
      return reaction.locked;
    },
    get state() {
      return state;
    },
    get hp() {
      return hp;
    },
    get heavy() {
      return heavy;
    },
    root,
  };
}
