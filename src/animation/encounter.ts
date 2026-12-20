import { rangedFor, scopeVisibility } from "../items/ranged";
import { projectile, clearLane, type ProjectileContact } from "./projectiles";
import { parryFlash } from "./parryFlash";
import * as T from "three";
import { free } from "../physics/move";
import { roadAt, coastAt } from "../world/geography/field";
import { centres } from "../world/geography/plan";
import { heightAt } from "../world/layout";
import type { Actor } from "../characters/controller";
import { toadstool } from "../characters/toadstool";
import { audio } from "../audio/gameAudio";
import type { HitTest } from "./melee";

const { smoothstep: S, clamp } = T.MathUtils;
const full = 56;
type State =
  | "idle"
  | "emerge"
  | "retreat"
  | "windup"
  | "jump"
  | "rest"
  | "stun"
  | "down";
export function mushroom(
  scene: T.Scene,
  camera: T.Camera,
  home: T.Vector3,
  phase: number,
  notify: (text: string) => void,
  practice = false,
) {
  const art = toadstool(scene),
    { root, bounce, hat, boots, shadow, bar, meter, bits, fabric } = art;
  const normalTint = fabric.emissive.clone(),
    frostTint = new T.Color(0x9bd2dd);
  const p = root.position.copy(home);
  const start = p.clone(),
    goal = p.clone(),
    recoil = new T.Vector3(),
    direction = new T.Vector3(),
    point = new T.Vector3();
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
  let hurt: Actor | undefined,
    hurtTime = 0,
    fall = false,
    grace = 0;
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
  const space = (a: T.Vector3, b: T.Vector3) =>
    Math.hypot(a.x - b.x, a.z - b.z);
  function safe(x: number, z: number, others: readonly T.Vector3[]) {
    return free(x, z, others) && heightAt(x, z) > -0.1;
  }
  function clearReaction() {
    if (hurt) {
      hurt.model.body.rotation.x = 0;
      hurt.model.body.position.z = 0;
      hurt = undefined;
    }
  }
  function reset() {
    sparks.hide();
    clearReaction();
    parried = false;
    blocked = false;
    awake = false;
    heavy = false;
    grace = leap = turn = 0;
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
  let lastStroke: object | undefined,
    blocked = false,
    parried = false;
  let frozen = false,
    blasted = false;
  const hit = (
    from: T.Vector3,
    to: T.Vector3,
    radius: number,
    damage: number,
    stroke: object,
    contact?: ProjectileContact,
  ) => {
    const rocket = contact?.attack.id === "rocket";
    if (
      !root.visible ||
      !hp ||
      lastStroke === stroke ||
      (!practice && !awake && !contact?.scoped && !rocket)
    )
      return false;
    if (p.distanceToSquared(from) > 49) return false;
    if (contact && space(p, contact.origin) > contact.range) return false;
    const segment = new T.Line3(from, to);
    // The stem and cap have different widths. A strike can connect with either.
    const touches = (height: number, r: number) => {
      const center = direction.copy(p);
      center.y += height * bounce.scale.y + bounce.position.y;
      segment.closestPointToPoint(center, true, point);
      return center.distanceToSquared(point) < (r + radius) ** 2;
    };
    if (!touches(1.35, 0.65) && !touches(0.54, 0.47)) return false;
    impact(damage, stroke, from, contact);
    return true;
  };
  function impact(
    damage: number,
    stroke: object,
    from: T.Vector3,
    contact?: ProjectileContact,
  ) {
    lastStroke = stroke;
    parried = false;
    hp = Math.max(0, hp - damage);
    frozen = contact?.attack.id === "ice";
    recoil
      .subVectors(p, from)
      .setY(0)
      .normalize()
      .multiplyScalar(damage >= 24 ? 0.53 : 0.121);
    if (contact)
      recoil
        .copy(contact.direction)
        .multiplyScalar(
          "sp" in contact.attack
            ? contact.attack.push
            : contact.attack.id === "wind"
              ? 2.6
              : frozen
                ? 0.08
                : 0.61,
        );
    blasted = contact?.attack.id === "rocket";
    flash = 0;
    enter(hp ? "stun" : "down");
  }
  function blast(at: T.Vector3, contact: ProjectileContact) {
    const { attack } = contact;
    // The direct hit and its explosion share one stroke. Never deal both.
    if (
      attack.id !== "rocket" ||
      !hp ||
      !root.visible ||
      lastStroke === contact
    )
      return;
    const center = point.copy(p);
    center.y += 1.35 * bounce.scale.y + bounce.position.y;
    const ratio = center.distanceTo(at) / attack.blastRadius;
    if (ratio >= 1 || !clearLane(at, p)) return;
    const power = 1 - ratio * ratio;
    impact(Math.ceil(attack.damage * power), contact, at, contact);
    recoil
      .subVectors(p, at)
      .setY(0)
      .normalize()
      .multiplyScalar(attack.push * power);
  }
  function collide(a: Actor) {
    connected = true;
    back.subVectors(a.pos, p).setY(0);
    if (back.lengthSq() < 0.001) back.subVectors(goal, start).setY(0);
    if (back.lengthSq() < 0.001) back.z = 1;
    back.normalize();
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
    hurt = a;
    hurtTime = 0;
    fall = heavy && !blocked;
    grace = fall ? 1.4 : 0.78;
    a.dodge.cancel();
    a.eating.stop();
    a.sitting = false;
    a.wave = 0;
    a.velocity.setScalar(0);
    a.combat.cancel();
    if (blocked) {
      audio.deflect(false);
      notify(heavy ? "防住重擊" : "防禦成功");
    } else {
      a.guard.release();
      a.vitals.damage(
        (heavy ? 18 : 8) *
          (a.model.wardrobe.current.body === "armor" ? 0.5 : 1),
      );
      a.model.root.rotation.y = Math.atan2(-back.x, -back.z);
      audio.strike(0, heavy ? 3 : 1);
    }
    // Rebound away from the player. One leap can deal damage only once.
    enter("rest");
    if (blocked) rebound(heavy ? 1.25 : 0.95, 0.26);
    else recoil.copy(back).multiplyScalar(-0.45);
  }
  function reaction(a: Actor, dt: number, others: readonly T.Vector3[]) {
    if (!hurt) return;
    if (hurt !== a || a.airborne || a.afloat) {
      clearReaction();
      return;
    }
    const prev = hurtTime;
    hurtTime += dt;
    const t = hurtTime,
      d = fall ? 0.33 : 0.21;
    const kick = (u: number) => 1 - (1 - clamp(u / d, 0, 1)) ** 3;
    const shift =
      (kick(t) - kick(prev)) *
      (blocked ? (heavy ? 0.56 : 0.12) : fall ? 1.28 : 0.69);
    const x = a.pos.x + back.x * shift,
      z = a.pos.z + back.z * shift;
    if (safe(x, z, others) && Math.abs(heightAt(x, z) - a.pos.y) < 0.48)
      a.pos.set(x, heightAt(x, z), z);
    const { body, head, arms, legs } = a.model;
    const lean = fall
      ? S(t, 0, 0.32) * (1 - S(t, 0.62, 1.06))
      : Math.sin(Math.PI * S(t, 0, 0.32));
    body.rotation.x = -(fall ? 1.51 : blocked ? 0.12 : 0.29) * lean;
    body.position.y += (fall ? 0.66 : 0.041) * lean;
    body.position.z = -0.12 * lean;
    head.rotation.x += 0.19 * lean;
    for (let i = 0; i < 2; i++) {
      arms[i].rotation.z += (2 * i - 1) * lean * (blocked ? 0.085 : 0.76);
      legs[i].rotation.x -= lean * (i ? 0.46 : 0.23);
      a.contacts[i].visible = !fall;
    }
    if (fall && prev < 0.32 && t >= 0.32) audio.strike(0, 1);
    if (t >= (fall ? 1.08 : blocked ? 0.22 : 0.34)) clearReaction();
  }
  function challenge(a: Actor, strong: boolean) {
    if (!hp || hurt || state === "jump" || state === "windup") return false;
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
  function applyRecoil(dt: number) {
    const before = Math.max(0, age - dt);
    // Resolve the short, fast kick in small steps so a low frame rate
    // cannot send the mushroom through a tree or across a water edge.
    const progress = (t: number) =>
      reboundTime
        ? 1 - (1 - Math.min(1, t / reboundTime)) ** 2
        : 1 - Math.exp(-9 * t);
    const push = progress(age) - progress(before);
    const steps = Math.ceil((push * recoil.length()) / 0.1);
    for (let i = 0; i < steps; i++) {
      const x = p.x + (push * recoil.x) / steps,
        z = p.z + (push * recoil.z) / steps;
      if (!safe(x, z, [])) {
        recoil.setScalar(0);
        break;
      }
      p.set(x, 0, z);
    }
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
      if (root.visible || awake || hurt) reset();
      return;
    }
    sparks.tick(dt);
    time += dt;
    age += dt;
    flash += dt;
    grace = Math.max(0, grace - dt);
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
      v.clampLength(0, clamp(v.length() - 2.28, 0, 1.25));
      goal.copy(start);
      for (let i = 1; i <= 8; i++) {
        const x = start.x + (v.x * i) / 8,
          z = start.z + (v.z * i) / 8;
        if (!safe(x, z, others)) break;
        goal.set(x, 0, z);
      }
      enter("emerge");
      audio.mushroom(false, false);
    }
    awake = chosen;
    if (state === "down") {
      if (blasted && age < 0.46) {
        applyRecoil(dt);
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
      if (age < wait - (heavy ? 0.23 : 0.13) && !a.dodge.busy) {
        goal.copy(a.pos);
        goal.y = 0;
      }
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
        goal.copy(start);
        for (let i = 1; i <= 24; i++) {
          const x = start.x + (delta.x * i) / 24,
            z = start.z + (delta.z * i) / 24;
          if (!safe(x, z, [])) break;
          goal.set(x, 0, z);
        }
        connected = false;
        turn++;
        audio.mushroom(false, heavy);
        enter("jump");
      }
    } else if (state === "jump") {
      const u = Math.min(1, age / (heavy ? 0.27 : 0.32));
      p.lerpVectors(start, goal, u);
      leap = 4 * u * (1 - u) * (heavy ? 0.32 : 0.21);
      if (
        !connected &&
        grounded &&
        !a.dodge.invulnerable &&
        !grace &&
        space(p, a.pos) < 1.16 &&
        Math.abs(heightAt(p.x, p.z) - a.pos.y) < 0.79
      )
        collide(a);
      else if (u === 1) {
        recoil.setScalar(0);
        enter("rest");
      }
    } else {
      applyRecoil(dt);
      if (!reboundTime) leap = Math.max(0, leap - dt * 4.2);
      if (
        age >
        (state === "stun"
          ? parried
            ? 1.29
            : frozen
              ? 1.45
              : 0.47
          : heavy
            ? 1.12
            : 0.75)
      ) {
        if (!practice && awake && grounded) challenge(a, turn % 2 === 1);
        else enter("idle");
      }
    }
    reaction(a, dt, others);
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
    root.visible = state !== "down" || age < 0.61;
    if (!root.visible) return;
    p.y = heightAt(p.x, p.z);
    const charge = state === "windup" ? S(age, 0, heavy ? 0.74 : 0.31) : 0;
    const stretch =
      state === "jump" && heavy ? 0.19 * (1 - S(age, 0.04, 0.21)) : 0;
    const flatten =
      -stretch +
      charge * (heavy ? 0.59 : 0.16) +
      (state === "rest" && !reboundTime
        ? 0.18 * (1 - S(age, 0.025, 0.21))
        : 0) +
      landing * (parried ? 0.23 : 0.13);
    const gone = state === "down" ? 1 - S(age, 0.085, 0.45) : 1;
    const hiding = practice
      ? 0
      : state === "idle"
        ? 1
        : state === "emerge"
          ? 1 - S(age, 0, 0.155)
          : state === "retreat"
            ? S(age, 0.45, 0.61)
            : 0;
    bounce.position.y = leap - (1.32 + 0.025 * Math.sin(time * 3)) * hiding;
    bounce.scale
      .set(1 + flatten * 0.46, 1 - flatten + 0.076 * leap, 1 + flatten * 0.46)
      .multiplyScalar(gone);
    if (state === "idle")
      root.rotation.y = (practice ? Math.PI : 0) + 0.28 * Math.sin(time * 3.1);
    bounce.rotation.z =
      state === "stun"
        ? 0.32 * Math.sin(24 * age) * Math.exp(-age * 6)
        : state === "down"
          ? age * 6
          : 0.105 * leap * Math.sin(time * 9);
    bounce.rotation.x =
      state === "jump"
        ? heavy
          ? 0.64
          : 0.32
        : reboundTime
          ? -(parried ? 0.57 : 0.28) * arc + 0.14 * landing
          : 0.21 * charge;
    hat.rotation.z =
      0.075 * Math.sin(7 * time) + charge * 0.07 * Math.sin(52 * time);
    hat.position.y = 1.12 + 0.044 * Math.sin(9 * time) - 0.054 * charge;

    boots.forEach(
      (b, i) => (b.position.z = 0.037 + (i ? 1 : -1) * 0.32 * leap),
    );
    fabric.emissive.copy(
      state === "stun" && frozen && !parried ? frostTint : normalTint,
    );
    fabric.emissiveIntensity =
      state === "stun" && frozen && !parried
        ? 0.72 + Math.exp(-15 * flash)
        : charge * (heavy ? 1.26 : 0.64) + 1.8 * Math.exp(-15 * flash);
    shadow.scale
      .set(0.65, 0.014, 0.51)
      .multiplyScalar(gone / (1 + 0.54 * leap));
    meter.visible = !practice && (awake || hp < full) && hp > 0;
    meter.position.y = 2.24 + leap;
    meter.quaternion.copy(root.quaternion).invert().multiply(camera.quaternion);
    bar.scale.x = hp / full;
    bar.position.x = -0.59 * (1 - bar.scale.x);
    bits.forEach((b, i) => {
      if (parried && state === "stun" && i < 3) {
        const angle = age * 5 + (i * Math.PI * 2) / 3;
        b.visible = true;
        b.scale.setScalar(1);
        b.position.set(
          0.49 * Math.cos(angle),
          2.06 + leap + 0.073 * Math.sin(2 * angle),
          0.49 * Math.sin(angle),
        );
        b.rotation.z = age * 7;
        return;
      }
      b.visible = flash < 0.43;
      if (!b.visible) return;
      const v = flash / 0.43,
        angle = i * 2.4,
        r = 0.32 + v * (hp ? 1 : 1.57);
      b.position.set(
        r * Math.cos(angle),
        leap + 0.9 + 3 * v * (1 - v) + (i % 4) * 0.13,
        r * Math.sin(angle),
      );
      b.scale.setScalar(1 - v);
      b.rotation.z = 12 * v;
    });
  }
  return {
    aim,
    blast,
    challenge,
    hit,
    tick,
    reset,
    home,
    release: clearReaction,
    get cue() {
      return (
        (state === "windup" && age >= (heavy ? 0.84 : 0.34)) || state === "jump"
      );
    },
    get locked() {
      return !!hurt;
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

// Three separate resting spots make one patch. Leave trails, water, and scenery clear.
function patches() {
  const result: T.Vector3[] = [];
  const { forest, farm, maple, summit } = centres;
  const sites = [
    [2.12, -5.88],
    [-11, -5.4],
    [13, -5.6],
    [forest[0] + 4, forest[1] + 2],
    [forest[0] - 6, forest[1] - 6],
    [farm[0] + 13, farm[1] + 5],
    [maple[0] - 6, maple[1] + 8],
    [summit[0] - 7, summit[1] - 6],
  ];
  for (const [x, z] of sites) {
    for (const [dx, dz] of [
      [0, 0],
      [1.94, -1.46],
      [-1.63, -2.06],
    ]) {
      for (let i = 0; i < 100; i++) {
        const r = 0.42 * Math.sqrt(i),
          a = x + dx + r * Math.sin(2.4 * i),
          b = z + dz + r * Math.cos(2.4 * i);
        if (
          coastAt(a, b) < 5 ||
          roadAt(a, b) < 1.65 ||
          !free(a, b, []) ||
          heightAt(a, b) < 0
        )
          continue;
        if (result.some((v) => Math.hypot(v.x - a, v.z - b) < 2.18)) continue;
        result.push(new T.Vector3(a, heightAt(a, b), b));
        break;
      }
    }
  }
  return result;
}
export function encounter(
  scene: T.Scene,
  camera: T.Camera,
  notify: (text: string) => void,
) {
  const homes = patches();
  const pack: ReturnType<typeof mushroom>[] = [];
  let target: (typeof pack)[number] | undefined;
  const dist = (a: Actor, m: (typeof pack)[number]) =>
    m.root.position.distanceToSquared(a.pos);
  const hit: HitTest = (from, to, r, damage, stroke) => {
    let struck = false;
    for (const m of pack) if (m.hit(from, to, r, damage, stroke)) struck = true;
    return struck;
  };
  const shots: ReturnType<typeof projectile>[] = [];
  function cast(a: Actor) {
    const { wand } = a.combat;
    const range = wand.selected.range;
    const root = a.model.root;
    if (
      !wand.begin((spell, tip) => {
        shots.push(projectile(scene, spell, root, tip, target?.root.position));
      })
    )
      return false;
    return acquire(a, range);
  }
  function shoot(a: Actor, sight?: T.Ray) {
    const weapon = rangedFor(a.model.wardrobe.current.hand);
    if (!weapon || a.combat.busy || (sight && !("scope" in weapon)))
      return false;
    if (
      !a.combat.ranged.begin(
        weapon,
        (spec, tip, round) => {
          shots.push(
            projectile(
              scene,
              spec,
              a.model.root,
              tip,
              target?.root.position,
              round,
              sight,
            ),
          );
        },
        !!sight,
      )
    )
      return false;
    return sight ? true : acquire(a, weapon.range);
  }
  function acquire(a: Actor, range: number) {
    const root = a.model.root;
    // A distant cap wakes only when the player attacks in its direction.
    // Keep the existing one-attacker rule even in a crowded patch.
    if (!target) {
      let closest: number = range;
      for (const m of pack) {
        if (!m.hp || !m.root.visible || m.state === "retreat") continue;
        const { x, z } = m.root.position.clone().sub(a.pos);
        const d = Math.hypot(x, z);
        if (
          d > closest ||
          x * Math.sin(root.rotation.y) + z * Math.cos(root.rotation.y) <
            0.83 * d
        )
          continue;
        if (!clearLane(a.pos, m.root.position)) continue;
        target = m;
        closest = d;
      }
    }
    if (
      target &&
      Math.hypot(
        target.root.position.x - a.pos.x,
        target.root.position.z - a.pos.z,
      ) <= range
    ) {
      const p = target.root.position;
      root.rotation.y = Math.atan2(p.x - a.pos.x, p.z - a.pos.z);
    }
    return true;
  }
  function release() {
    for (const shot of shots) shot.dispose();
    shots.length = 0;
    for (const m of pack) if (m.locked) m.release();
    target = undefined;
  }
  function reset() {
    release();
    for (const m of pack) if (m.root.visible || !m.hp) m.reset();
  }
  function tick(a: Actor, dt: number, others: readonly T.Vector3[]) {
    if (a.layer !== "surface" || a.onCloud) {
      reset();
      return;
    }
    const hand = a.model.wardrobe.current.hand;
    const weapon = rangedFor(hand);
    let visibility = weapon && "scope" in weapon ? scopeVisibility : 25;
    for (const shot of shots)
      visibility = Math.max(visibility, shot.scopeRange + 2);
    // Build only nearby patches. The rest of the world costs no meshes or draw calls.
    for (const home of homes) {
      if (
        home.distanceToSquared(a.pos) > visibility ** 2 ||
        pack.some((m) => m.home === home)
      )
        continue;
      pack.push(
        mushroom(scene, camera, home, (pack.length * 0.397) % 1, notify),
      );
    }
    const leash = hand === "wand" ? 16 : (weapon?.range ?? 6.5) + 2;
    // Only one attacker commits at a time. A knockdown always leaves time to get up.
    if (
      target &&
      !target.locked &&
      (a.sleeping ||
        !target.hp ||
        a.afloat ||
        a.magic ||
        target.home.distanceToSquared(a.pos) > leash ** 2)
    )
      target = undefined;
    if (!target && !a.sleeping && !a.airborne && !a.afloat && a.vitals.hp > 0) {
      let best = 4.29 ** 2;
      for (const m of pack) {
        if (!m.hp || m.state === "retreat") continue;
        const d = dist(a, m);
        if (d < best) {
          best = d;
          target = m;
        }
      }
    }
    for (const m of pack) m.tick(a, dt, others, m === target, visibility);
    for (let i = shots.length - 1; i >= 0; i--) {
      const shot = shots[i];
      const done = shot.tick(
        dt,
        (from, to, contact) => {
          const { radius, damage } = contact.attack;
          if (contact.scoped || contact.attack.id === "rocket")
            return pack.some((m) =>
              m.hit(from, to, radius, damage, contact, contact),
            );
          return (
            target?.hit(from, to, radius, damage, contact, contact) ?? false
          );
        },
        (at, contact) => {
          for (const m of pack) m.blast(at, contact);
        },
      );
      if (done) {
        shot.dispose();
        shots.splice(i, 1);
      }
    }
  }
  function aim(a: Actor) {
    target?.aim(a);
  }
  return {
    tick,
    aim,
    hit,
    reset,
    release,
    pack,
    cast,
    shoot,
    homes,
    get target() {
      return target;
    },
    get locked() {
      return !!target?.locked;
    },
  };
}
