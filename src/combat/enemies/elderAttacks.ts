import * as T from "three";
import { group, shape } from "../../core/shapes";
import { sequence } from "../../core/sequence";
import { addLash } from "../../items/vine";
import { rose } from "../../items/rose";
import { heightAt } from "../../world/layout";
import { bark } from "../../world/forestDetail";
import { driftingPetals } from "../melee/petals";
import { canContact } from "./enemyAI";
import { audio } from "../../audio/gameAudio";
import type { Actor } from "../../characters/controller";
import { roseSocket } from "../../world/elderTree";

const S = T.MathUtils.smoothstep;
const count = 16,
  spacing = 0.81,
  interval = 0.068,
  life = 0.64;
export const rootReach = 2.5 + (count - 1) * spacing;
const up = new T.Vector3(0, 1, 0);

export function elderAttacks(scene: T.Scene, home: T.Vector3) {
  const fx = group(scene);
  fx.name = "神木攻擊";
  const rand = sequence(764);
  const thorn = new T.ConeGeometry(0.17, 1, 9, 5);
  // Split, swept tips with a warm exposed core.
  const verts = thorn.attributes.position,
    colors = [];
  for (let i = 0; i < verts.count; i++) {
    const t = verts.getY(i) + 0.5;
    verts.setXYZ(
      i,
      verts.getX(i) * (1 - 0.47 * t),
      t,
      verts.getZ(i) + 0.21 * t * t,
    );
    colors.push(
      ...new T.Color(0x462622).lerp(new T.Color(0xffdaa1), t ** 2).toArray(),
    );
  }
  thorn.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  thorn.computeVertexNormals();
  const tip = new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.69,
    emissive: 0x230803,
  });
  const roots = Array.from({ length: count }, (_, i) => {
    const row = group(fx);
    const spikes = group(row);
    for (let j = -2; j <= 2; j++) {
      const spike = shape(
        spikes,
        thorn,
        j % 2 ? bark : tip,
        j * 0.54,
        -0.09,
        rand() * 0.37 - 0.19,
      );
      spike.scale.set(1.14, 2.92 + rand() * 0.57 - Math.abs(j) * 0.53, 1.14);
      spike.rotation.z = -j * (0.11 + rand() * 0.08);
    }
    return { row, spikes, delay: i * interval };
  });
  const grip = group(fx);
  const lash = addLash(grip);
  lash.visible = true;
  lash.position.setScalar(0);
  lash.scale.setScalar(3.4);
  for (const i of [4, 13, 22]) rose(lash.children[i], 0.062, 0, 0.02, 0.093);
  const petals = driftingPetals(fx);
  const segment = new T.Line3(),
    closest = new T.Vector3(),
    target = new T.Vector3(),
    delta = new T.Vector3();
  let whip = false,
    side = 1,
    age = 0,
    wind = 0,
    active = false;
  function clear() {
    active = fx.visible = false;
    petals.update(0);
  }
  clear();
  function begin(hero: T.Vector3, turn: number, fast: boolean) {
    active = fx.visible = true;
    grip.visible = false;
    age = 0;
    wind = fast ? 0.69 : 0.95;
    whip = turn % 2 === 1;
    side = turn % 4 === 1 ? 1 : -1;
    target.copy(hero);
    const socket = roseSocket(side);
    grip.position.set(...socket).add(home);
    const yaw = Math.atan2(hero.x - home.x, hero.z - home.z);
    for (const [i, { row, spikes }] of roots.entries()) {
      row.visible = !whip;
      if (whip) continue;
      spikes.visible = false;
      const r = 2.5 + i * spacing;
      const x = home.x + Math.sin(yaw) * r,
        z = home.z + Math.cos(yaw) * r;
      row.position.set(x, heightAt(x, z), z);
      row.rotation.y = yaw;
      for (const spike of spikes.children) {
        const { x: dx, z: dz } = spike.position;
        spike.position.y =
          heightAt(
            x + dx * Math.cos(yaw) + dz * Math.sin(yaw),
            z - dx * Math.sin(yaw) + dz * Math.cos(yaw),
          ) -
          row.position.y -
          0.1;
      }
    }
    return whip ? "薔薇鞭・注意鞭子來向！" : "荊棘突刺・往兩側閃避！";
  }
  // The first joint stays in the flower on the trunk. A lateral ripple travels
  // down the whip as the tip snaps through the committed target position.
  function lashAt(t: number, hero: Actor) {
    const open = S(t, -0.49, 0.36) * (1 - S(t, 0.67, 1.16));
    grip.visible = open > 0.005;
    if (!grip.visible) return false;
    const origin = grip.position;
    let contact = false;
    segment.start.copy(origin);
    for (const [i, node] of lash.children.entries()) {
      const u = (i + 1) / lash.children.length,
        f = u * open;
      const reach = f * 1.2;
      const swing = 1 - 2 * S(t + 0.17 * (1 - u), 0.31, 0.68);
      const bulge = Math.sin(Math.PI * f);
      const end = segment.end;
      end.copy(origin).lerp(target, reach);
      end.x +=
        side * (3.6 * f * swing + 1.07 * bulge * Math.sin(11 * u - 14 * t));
      end.y +=
        reach * 1.02 +
        bulge * (0.25 + 1.7 * Math.abs(swing)) +
        f * 1.7 * (1 - open);
      end.z += 0.72 * bulge * Math.sin(9 * u - 11 * t);
      node.position.copy(segment.start).sub(origin).divideScalar(lash.scale.x);
      delta.subVectors(end, segment.start);
      const length = delta.length() / lash.scale.x;
      node.children[0].scale.y = length;
      node.children[0].position.y = length * 0.5;
      node.quaternion.setFromUnitVectors(up, delta.normalize());
      if (t >= 0.36 && t <= 0.64) {
        segment.closestPointToPoint(targetChest, true, closest);
        if (
          closest.distanceToSquared(targetChest) < 1.13 ** 2 &&
          canContact(hero, closest, 1.13, 2.8)
        )
          contact = true;
      }
      segment.start.copy(end);
    }
    return contact;
  }
  const targetChest = new T.Vector3();
  function tick(dt: number, hero: Actor) {
    petals.update(dt);
    if (!active) return false;
    const prev = age - wind;
    age += dt;
    const t = age - wind;
    if (prev < 0 && t >= 0) audio.swing(1, 2);
    let contact = false;
    if (whip) {
      targetChest.copy(hero.pos).y += 1;
      const samples = Math.max(1, Math.ceil(dt * 90));
      for (let i = 1; i <= samples; i++)
        if (lashAt(prev + (i * dt) / samples, hero)) contact = true;
      if (t > 0.13 && t < 0.74 && Math.floor(t * 34) !== Math.floor(prev * 34))
        petals.release(lash);
      if (t >= 1.16) active = false;
    } else {
      for (const { row, spikes, delay } of roots) {
        const u = t - delay;
        spikes.visible = u > 0 && u < life;
        if (!spikes.visible) continue;
        spikes.scale.y = S(u, 0, 0.14) * (1 - S(u, 0.32, life));
        if (u >= 0.05 && u < 0.34 && canContact(hero, row.position, 1.8, 2.8))
          contact = true;
      }
      if (t >= (count - 1) * interval + life) active = false;
    }
    return contact;
  }
  return {
    begin,
    tick,
    clear,
    get busy() {
      return active;
    },
    get heavy() {
      return whip;
    },
  };
}
