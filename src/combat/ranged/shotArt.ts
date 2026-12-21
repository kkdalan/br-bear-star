import { rocketFire } from "./rocketFire";
import * as T from "three";
import { glow } from "../core/glow";
import type { Ranged } from "./catalog";

const V = T.Vector3;
const forward = new V(-1, 0, 0),
  up = new V(0, 1, 0);
const speck = new T.OctahedronGeometry(1);
const streak = new T.CylinderGeometry(1, 0.14, 1, 7);
const S = T.MathUtils.smoothstep;
const bullet = new T.LatheGeometry(
  [
    [0, -0.5],
    [0.17, -0.5],
    [0.17, 0.05],
    [0.14, 0.26],
    [0.06, 0.46],
    [0, 0.5],
  ].map(([x, y]) => new T.Vector2(x, y)),
  12,
);
const jacket = new T.MeshStandardMaterial({
  color: 0xc5824c,
  metalness: 0.63,
  roughness: 0.31,
});
const empty = new T.CylinderGeometry(0.018, 0.019, 0.079, 10);
const brass = new T.MeshStandardMaterial({
  color: 0xffbc52,
  metalness: 0.48,
  roughness: 0.32,
});

// The round keeps the equipped arrow/rocket's geometry, materials and scale.
// Only the effect materials are owned by this flight.
export function shotArt(
  scene: T.Scene,
  weapon: Ranged,
  origin: T.Vector3,
  yaw: number,
  path: (metres: number) => T.Vector3,
  loaded?: T.Object3D,
  scoped = false,
) {
  const group = new T.Group();
  group.name = "shot-" + weapon.id;
  group.position.set(origin.x, 0, origin.z);
  group.rotation.y = yaw;
  scene.add(group);
  const bow = weapon.kind === "bow",
    rocket = weapon.kind === "rocket",
    sniper = "scope" in weapon;
  const gun = !bow && !rocket;
  const firstPerson = scoped && gun && !sniper;
  const arrowView = bow && scoped;
  const slug =
    gun && (!scoped || firstPerson) ? new T.Mesh(bullet, jacket) : undefined;
  const shell = gun && !scoped ? new T.Mesh(empty, brass) : undefined;
  if (shell) group.add(shell);
  if (slug) {
    group.add(slug);
    slug.scale.setScalar(
      weapon.kind === "pistol" ? 0.067 : sniper ? 0.116 : 0.094,
    );
  }
  const round = loaded?.clone();
  if (round && loaded) {
    round.visible = true;
    loaded.getWorldScale(round.scale);
    group.add(round);
  }
  const color = bow ? 0x8affe0 : 0xffb957;
  const materials = new Set<T.Material>();
  function halo(tint: number) {
    const sprite = glow();
    sprite.material.color.set(tint);
    group.add(sprite);
    materials.add(sprite.material);
    return sprite;
  }
  function paint(tint: number) {
    const m = new T.MeshBasicMaterial({
      color: tint,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    });
    materials.add(m);
    return m;
  }
  const start = path(0);
  const muzzleOffset = weapon.kind === "pistol" ? 0.062 : 0.087;
  const below = new V();
  const head = new V();
  const flash = halo(rocket ? 0xff6111 : color);
  flash.position.copy(start);
  const light = halo(rocket ? 0xff541b : color);
  const core = halo(rocket ? 0xffd748 : 0xfff6d6);
  const trail = new T.Mesh(streak, paint(color));
  const white = new T.Mesh(streak, paint(0xfff6dc));
  group.add(trail, white);
  const spark = paint(rocket ? 0xff9b1e : color);
  const sparks = Array.from({ length: rocket ? 46 : 9 }, (_, i) => {
    const mesh = new T.Mesh(speck, spark);
    const a = i * 2.4,
      v = Math.sin(13 * i + 2) * 0.86,
      r = Math.sqrt(1 - v * v);
    const dir = new V(r * Math.sin(a), v, r * Math.cos(a));
    mesh.quaternion.setFromUnitVectors(up, dir);
    group.add(mesh);
    return { mesh, dir };
  });
  const fire = rocket ? rocketFire(group, path, scoped) : undefined;
  return {
    draw(t: number, d: number, after: number, hit: boolean) {
      const at = path(d);
      const tangent = path(d + 0.03)
        .sub(at)
        .normalize();
      head.copy(at);
      if (arrowView) {
        // Bring the visible arrow up from below onto the sight ray.
        const near = 1 - S(d, 0, 4);
        below.set(0, -tangent.z, tangent.y);
        head
          .addScaledVector(tangent, 1.26 * near)
          .addScaledVector(below, 0.135 * near);
        tangent.addScaledVector(below, -0.105 * near).normalize();
      }
      if (round) {
        round.visible = !after && !(rocket && scoped && d < 1.22);
        round.position.copy(head);
        round.quaternion.setFromUnitVectors(forward, tangent);
      }
      // The collision ray starts at eye level. Project the visible tracer
      // from the lower sight line, meeting the ray at the end of its flight.
      const streakStart = firstPerson
        ? Math.max(0.93, d - weapon.speed * 0.055)
        : 0;
      if (firstPerson) {
        below.set(0, -tangent.z, tangent.y);
        head.addScaledVector(
          below,
          muzzleOffset * (1 - d / weapon.range) * (1 - S(after, 0, 0.04)),
        );
        flash.position.copy(path(0.94)).addScaledVector(below, 0.056);
      }
      if (slug) {
        slug.visible = !after;
        slug.position.copy(head);
        slug.quaternion.setFromUnitVectors(up, tangent);
      }
      if (shell) {
        const age = t - (sniper ? 0.3 : 0.015);
        shell.visible = age > 0 && age < 0.49;
        shell.position.copy(start);
        shell.position.x -= age * 1.95;
        shell.position.y += age * (1.68 - 8.5 * age);
        shell.position.z -=
          Math.min(start.z * 0.55, sniper ? 1 : 0.55) + age * 0.7;
        shell.rotation.set(5 * age, 37 * age, 24 * age);
      }
      flash.visible = !scoped || firstPerson;
      trail.visible = white.visible =
        !rocket &&
        (!scoped || (firstPerson && d > streakStart) || (arrowView && !after));
      flash.scale.setScalar(
        (firstPerson
          ? 0.077
          : bow
            ? 0.29
            : rocket
              ? 1.6
              : sniper
                ? 1.32
                : 0.84) *
          (1 - S(t, 0.022, gun ? 0.073 : 0.12)),
      );
      // Keep a short streak visible even when a fast shot resolves in one frame.
      const fade = 1 - S(after, 0.008, gun ? 0.045 : 0.123);
      if (trail.visible) {
        const tail = arrowView
          ? head.clone().addScaledVector(tangent, -1.06)
          : firstPerson
            ? path(streakStart).addScaledVector(
                below,
                muzzleOffset * (1 - streakStart / weapon.range),
              )
            : path(
                d -
                  (bow
                    ? 1.28
                    : sniper
                      ? 1.25
                      : weapon.kind === "pistol"
                        ? 0.56
                        : 0.87),
              );
        const span = head.clone().sub(tail);
        trail.position.lerpVectors(tail, head, 0.5);
        trail.quaternion.setFromUnitVectors(up, span.clone().normalize());
        const width = firstPerson
          ? 0.006
          : arrowView
            ? 0.009
            : bow
              ? 0.014
              : 0.009;
        trail.scale.set(width, span.length(), width);
        trail.material.opacity = fade * (bow ? 0.39 : 0.74);
        white.position.copy(trail.position);
        white.quaternion.copy(trail.quaternion);
        white.scale.copy(trail.scale).multiply(new V(0.39, 1, 0.39));
        white.material.opacity = fade;
      }
      const impact = after > 0 && (hit || rocket);
      light.visible = core.visible =
        (!scoped && !rocket) || firstPerson || arrowView || impact;
      fire?.draw(t, d, after, at, tangent, (round?.scale.x ?? 0.57) * 0.79);
      const blast = rocket
        ? (3.5 + S(after, 0, 0.09) * 2.6) * (1 - S(after, 0.045, 0.28))
        : 1.1 * (1 - S(after, 0, 0.19));
      const size = impact
        ? blast
        : fade * (arrowView ? 0.12 : bow ? 0.19 : 0.105);
      light.position.copy(impact ? at : head);
      core.position.copy(light.position);
      light.scale.setScalar(size);
      core.scale.setScalar(size * (impact ? 0.69 : 0.39));
      const life = after / (rocket ? 0.72 : 0.2);
      spark.opacity = 1 - S(life, 0.2, 1);
      for (const [i, { mesh, dir }] of sparks.entries()) {
        mesh.visible = impact && life < 1;
        if (!mesh.visible) continue;
        const reach =
          (rocket ? 5.25 : 0.49) * (0.55 + 0.45 * Math.sin(i * 39) ** 2);
        mesh.position
          .copy(at)
          .addScaledVector(dir, reach * (1 - (1 - life) ** 3));
        mesh.position.y -= after * after * 4;
        const w = (rocket ? 0.019 : 0.022) * (1 - life);
        mesh.scale.set(w, w * 5, w);
      }
    },
    dispose() {
      fire?.dispose();
      group.removeFromParent();
      materials.forEach((m) => m.dispose());
    },
  };
}
