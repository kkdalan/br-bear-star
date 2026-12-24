import * as T from "three";
import { scorpion } from "../../../combat/enemies/scorpion";
import { venomJet, venomMaterial } from "./venom";
import { audio } from "../../../audio/gameAudio";
import { heightAt } from "../../layout";
import { yard } from "../../royalRoad";

const { smoothstep } = T.MathUtils;
const flight = 0.53;
export const waveSeconds = 12;
export const dashOut = 1.75;
const delay = 0.73;

// The two rows of screens and the gaps beside the door keep the escape lane open.
const entrances = [
  [5.85, -1.42],
  [-5.85, -1.6],
  [4.15, 3.96],
  [-4.15, 3.96],
  [3.14, -4.71],
  [-3.14, -4.71],
  [5.86, 1.56],
  [-5.86, 1.26],
];
export type Impact = "miss" | "hit" | "guard" | "counter";
export function swarm(arena: T.Group) {
  const crowd = Array.from({ length: 10 }, () => ({
    ...scorpion(arena),
    stagger: 0,
    winding: 0,
    snap: 0,
    retreat: -1,
  }));
  const green = venomMaterial();
  const jets = Array.from({ length: 4 }, () => venomJet(arena, green));
  const drops = new T.InstancedMesh(new T.SphereGeometry(1, 9, 6), green, 256);
  drops.frustumCulled = false;
  arena.add(drops);
  const pivot = new T.Object3D(),
    v = new T.Vector3(),
    up = new T.Vector3(0, 1, 0);
  function bead(p: T.Vector3, r: number, length = r) {
    if (drops.count >= drops.instanceMatrix.count) return;
    pivot.position.copy(p);
    pivot.scale.set(r, length, r);
    pivot.updateMatrix();
    drops.setMatrixAt(drops.count++, pivot.matrix);
  }
  type Bug = (typeof crowd)[number];
  const shots: {
    bug: Bug;
    age: number;
    source: T.Vector3;
    goal: T.Vector3;
    back: boolean;
  }[] = [];
  const splashes: { age: number; at: T.Vector3 }[] = [];
  let next = 0,
    turn = 0;
  function reset() {
    shots.length = splashes.length = 0;
    turn = next = 0;
    for (const c of crowd) {
      c.stagger = c.winding = c.snap = 0;
      c.retreat = -1;
    }
  }
  function tick(
    dt: number,
    stage: number,
    t: number,
    combat: number,
    position: T.Vector3,
    impact: (at: T.Vector3) => Impact,
  ) {
    const room = stage === 15,
      rescue = stage === 18,
      rush = stage === 17;
    const count = room ? entrances.length : crowd.length;
    let visibleJets = 0;
    jets.forEach((jet) => (jet.mesh.visible = false));
    drops.count = 0;
    const ingress = (i: number) => {
      if (!room) return 0;
      const start = 2.64 + i * 0.68;
      const cycle = (Math.max(0, combat) + i * 1.09) % 8.7;
      const withdraw =
        smoothstep(cycle, 5.6, 7.05) * (1 - smoothstep(cycle, 7.05, 8.7));
      return Math.max(
        1 - smoothstep(t, start, start + 2.27),
        withdraw * smoothstep(combat, 0.2, 2.2),
      );
    };
    if (combat >= next && !rescue) {
      const fire = (index: number) => {
        const bug = crowd[index];
        bug.winding = delay;
        shots.push({
          bug,
          age: -delay,
          source: new T.Vector3(),
          goal: new T.Vector3(),
          back: false,
        });
      };
      for (let k = 0; k < count; k++) {
        const i = (turn * 7 + (room ? 2 : 1) + k) % count;
        const c = crowd[i];
        if (!c.stagger && !c.winding && ingress(i) < 0.1) {
          fire(i);
          break;
        }
      }
      turn++;
      next += room ? 1.06 : rush ? 0.73 : 1.13;
    }

    crowd.forEach((c, i) => {
      const p = c.root.position;
      c.root.visible = i < count;
      if (!c.root.visible) return;
      c.stagger = Math.max(0, c.stagger - dt);
      c.snap = Math.max(0, c.snap - dt * 3.7);
      c.winding = Math.max(0, c.winding - dt);
      const since = c.retreat < 0 ? -1 : t - c.retreat;
      const recoil = smoothstep(since, 0, 1.67);
      let pace = 0;
      if (room) {
        const [x, z] = entrances[i];
        // Retreat in rotation and reuse the slots for the next arrivals.
        const inset = ingress(i);
        const side = i === 0 || i === 1 || i >= 6;
        const dir = side ? Math.sign(x) : Math.sign(z);
        p.set(
          x +
            (side
              ? dir * inset * 3.86
              : Math.sign(x) * (0.15 + (z > 0 ? 0.28 : 0)) * inset),
          0,
          z + (!side ? dir * inset * 3.48 : 0),
        );
        if (inset > 0.96) {
          c.root.visible = false;
          return;
        }
        pace = inset > 0.02 ? 1 : 0.22;
      } else {
        const a = i * Math.PI * 0.2 + 0.21;
        const radius = rescue
          ? 1 - 0.112 * smoothstep(t, 0, 1.36) + recoil * 1.48
          : 1 + (stage === 16 ? (1 - smoothstep(t, 0.3, 2.16)) * 0.42 : 0);
        p.set(Math.sin(a) * 6.47 * radius, 0, Math.cos(a) * 4.94 * radius);
        pace = rescue || (stage === 16 && t < 2.2) ? 1 : 0.28;
        if (
          rescue &&
          (recoil >= 0.99 || (p.z < -6.32 && p.x > -2.4 && p.x < 6.4))
        )
          c.root.visible = false;
      }
      const heading = Math.atan2(position.x - p.x, position.z - p.z);
      const dist =
        0.19 * Math.sin(t * 1.84 + 2.7 * i) +
        0.94 * smoothstep(c.stagger, 0, 0.85);
      p.x -= Math.sin(heading) * dist;
      p.z -= Math.cos(heading) * dist;
      if (!room) p.y = heightAt(p.x + yard.x, p.z + yard.z) - arena.position.y;
      c.root.rotation.y = heading + Math.PI * smoothstep(since, 0.08, 0.63);
      if (since >= 0)
        p.y += 0.36 * Math.sin(Math.PI * smoothstep(since, 0, 0.53));
      c.root.rotation.x = -0.24 * smoothstep(c.stagger, 0.63, 1);
      c.pose(
        t + i,
        t * (pace > 0.5 ? 15 : 4) + i * 4,
        pace,
        c.winding > 0 ? 1 - c.winding / delay : 0,
        c.snap,
      );
    });
    for (let j = shots.length - 1; j >= 0; j--) {
      const shot = shots[j],
        { source, goal, bug, back } = shot;
      const before = shot.age;
      shot.age += dt;
      if (shot.age < 0) continue;
      if (before < 0) {
        if (!bug.root.visible) {
          shots.splice(j, 1);
          continue;
        }
        bug.tip.getWorldPosition(source).sub(arena.position);
        goal.copy(position);
        goal.y += 0.81;

        bug.snap = 1;
        audio.swing(0, 2);
      }
      jets[visibleJets++]?.draw(source, goal, Math.min(1, shot.age / flight));
      pivot.quaternion.setFromUnitVectors(
        up,
        v.subVectors(goal, source).normalize(),
      );
      for (let i = 0; i < 19; i++) {
        const u = (shot.age - 0.019 * i) / flight;
        if (u < 0 || u > 1) continue;
        const drift = 0.035 + 0.009 * i;
        v.lerpVectors(source, goal, u);
        v.y += 1.71 * u * (1 - u) - drift * (0.5 + Math.sin(7 * i) + 0.9 * u);
        v.x += drift * Math.sin(14 * i);
        v.z += drift * Math.cos(12 * i);
        const r = 0.016 + 0.014 * Math.sin(7.45 * i);
        bead(v, r, r * (2.7 + Math.sin(i)));
      }
      if (shot.age < flight) continue;
      const outcome = back ? "hit" : impact(goal);
      splashes.push({ age: 0, at: goal.clone() });
      if (outcome === "counter") {
        source.copy(goal);
        goal.copy(bug.root.position);
        goal.y += 0.66;
        shot.age = 0;
        shot.back = true;
      } else {
        if (back) bug.stagger = 1.14;
        shots.splice(j, 1);
      }
    }
    pivot.quaternion.identity();
    for (let j = splashes.length - 1; j >= 0; j--) {
      const s = splashes[j],
        t = (s.age += dt);
      if (t > 1.48) {
        splashes.splice(j, 1);
        continue;
      }
      const a = 1 - smoothstep(t, 0.48, 1.48);
      for (let i = 0; i < 30; i++) {
        const k = Math.min(t, 0.37) * (0.28 + (i % 9) * 0.34);
        v.copy(s.at);
        v.x += Math.sin(i * 8) * k;
        v.z += Math.cos(i * 8) * k;
        const ground = room
          ? 0.017
          : heightAt(v.x + yard.x, v.z + yard.z) - arena.position.y + 0.026;
        v.y += (i % 6) * 0.8 * t - 16 * t * t;
        const r = a * (0.018 + 0.009 * (i % 5));
        if (v.y <= ground) {
          v.y = ground;
          bead(v, r * ((i % 3) + 1.47), 0.009 * a);
        } else bead(v, r, r * 1.67);
      }
    }
    drops.instanceMatrix.needsUpdate = true;
  }
  return {
    tick,
    crowd,
    reset,
    dispose() {
      drops.dispose();
      drops.geometry.dispose();
      jets.forEach((j) => j.dispose());
      green.dispose();
      for (const c of crowd)
        c.tip.children.forEach((b) => {
          if (b instanceof T.Mesh) {
            b.material.dispose();
            b.geometry.dispose();
          }
        });
    },
  };
}
