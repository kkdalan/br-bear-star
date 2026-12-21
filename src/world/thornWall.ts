import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { group, shape } from "../core/shapes";
import { sequence } from "../core/sequence";
import { sprays } from "./botany/canopy";
import { heightAt } from "./layout";
import { briars } from "./thicket";
import { chapter } from "./chapter";
import { bark } from "./forestDetail";

// Each section shares its end sample with the next one. Twist the shoots
// around a common spine so a steep hillside doesn't leave any daylight below.
export function thornWall(scene: T.Scene) {
  const rand = sequence(724);
  const wall = group(scene);
  wall.name = "神木荊棘";
  wall.visible = false;
  const stem = bark.clone();
  stem.color.setHex(0x96ad53);
  stem.vertexColors = true;
  const spike = new T.ConeGeometry(0.15, 0.79, 7);
  spike.translate(0, 0.3, 0);
  const thorn = new T.MeshStandardMaterial({
    color: 0xa33547,
    roughness: 0.63,
  });
  const up = new T.Vector3(0, 1, 0),
    pivot = new T.Object3D();
  const parts: T.Group[] = [];
  const spine = briars.map(({ x, z }, i) => {
    const prev = briars[Math.max(0, i - 1)],
      next = briars[Math.min(briars.length - 1, i + 1)];
    const normal = new T.Vector3(
      next.z - prev.z,
      0,
      prev.x - next.x,
    ).normalize();
    const base = new T.Vector3(x, heightAt(x, z), z);
    const height = 3.1 + 0.52 * Math.cos(i * 0.57) + 0.34 * Math.sin(i * 0.23);
    return { base, normal, height };
  });
  const step = 22;
  const tint = new T.Color();
  for (let start = 0; start < spine.length - 1; start += step) {
    const chunk = spine.slice(start, start + step + 1);
    const section = group(wall);
    section.position.copy(chunk[Math.floor(chunk.length / 2)].base);
    parts.push(section);
    const stems: T.BufferGeometry[] = [];
    const count = (chunk.length - 1) * 5;
    const leaves = sprays(section, count * 2);
    const spines = new T.InstancedMesh(spike, thorn, count);
    section.add(spines);
    for (let n = 0; n < 7; n++) {
      const points = chunk.map(({ base, normal, height }, j) => {
        const t = start + j;
        const a = t * (n % 2 ? 1.18 : -1.31) + n * 2.4;
        const p = base
          .clone()
          .sub(section.position)
          .addScaledVector(normal, 0.43 * Math.cos(a));
        p.y += (height * n) / 6 + Math.sin(a) * (n === 0 ? 0.12 : 0.54);
        return p;
      });
      const curve = new T.CatmullRomCurve3(points);
      const tube = new T.TubeGeometry(
        curve,
        (chunk.length - 1) * 3,
        0.47 - n * 0.034,
        8,
      );
      const uv = tube.attributes.uv;
      const colors = new T.BufferAttribute(new Float32Array(uv.count * 3), 3);
      tint.setHSL(0.15 + n * 0.014, 0.43, 0.52 + n * 0.045);
      for (let k = 0; k < uv.count; k++) {
        uv.setX(k, uv.getX(k) * (chunk.length - 1) * 0.36);
        colors.setXYZ(k, tint.r, tint.g, tint.b);
      }
      tube.setAttribute("color", colors);
      stems.push(tube);
      if (n < 2) continue;
      for (let j = 0; j < chunk.length - 1; j++) {
        const idx = j * 5 + n - 2;
        const v = chunk[j].normal.clone().multiplyScalar(rand() < 0.5 ? 1 : -1);
        v.y = 0.3 + rand() * 1.3;
        v.normalize();
        const bud = points[j].clone().addScaledVector(v, 0.24);
        pivot.position.copy(bud);
        pivot.quaternion.setFromUnitVectors(up, v);
        pivot.scale.setScalar(0.68 + rand() * 0.77);
        pivot.updateMatrix();
        spines.setMatrixAt(idx, pivot.matrix);
        for (let k = 0; k < 2; k++) {
          pivot.position.copy(points[j]).addScaledVector(v, k ? -0.2 : 0.2);
          pivot.rotation.set(
            rand() * 1.4 - 0.6,
            rand() * 6.28,
            rand() * 4.6 - 2.3,
          );
          pivot.scale.setScalar(0.72 + rand() * 1.01);
          pivot.updateMatrix();
          leaves.setMatrixAt(idx * 2 + k, pivot.matrix);
          leaves.setColorAt(
            idx * 2 + k,
            tint.setHSL(0.2 + rand() * 0.12, 0.56, 0.48 + rand() * 0.36),
          );
        }
      }
    }
    shape(section, mergeGeometries(stems), stem);
  }
  // Do not replay the retreat when loading an already open road.
  let retreat: number | undefined;
  let wasSealed = false;
  return (time: number, hero: T.Vector3, surface: boolean) => {
    if (!chapter.crossed) retreat = undefined;
    else if (wasSealed) retreat = time;
    wasSealed = !chapter.crossed;
    const t =
      retreat === undefined
        ? chapter.crossed
          ? 1
          : 0
        : T.MathUtils.smoothstep(time - retreat, 0, 1.6);
    wall.visible = surface && t < 1;
    if (!wall.visible) return;
    wall.position.y = -6 * t;
    for (const g of parts)
      g.visible = g.position.distanceToSquared(hero) < 70 ** 2;
  };
}
