import * as T from "three";
import { glow } from "../core/glow";
import type { Ranged } from "./catalog";

const V = T.Vector3;
const forward = new V(-1, 0, 0),
  up = new V(0, 1, 0);
const speck = new T.OctahedronGeometry(1);
const streak = new T.CylinderGeometry(1, 0.14, 1, 7);
const puff = new T.IcosahedronGeometry(1, 1);
const S = T.MathUtils.smoothstep;
const fireTint = new T.Color(0xf54b0b),
  sootTint = new T.Color(0x504743);
const wave = new T.RingGeometry(0.94, 1, 80);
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
  const slug = gun && !scoped ? new T.Mesh(bullet, jacket) : undefined;
  const shell = gun && !scoped ? new T.Mesh(empty, brass) : undefined;
  if (slug && shell) {
    group.add(slug, shell);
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
  function paint(tint: number, smoke = false) {
    const m = new T.MeshBasicMaterial({
      color: tint,
      transparent: true,
      depthWrite: false,
      blending: smoke ? T.NormalBlending : T.AdditiveBlending,
    });
    materials.add(m);
    return m;
  }
  const start = path(0);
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
  const smoke = Array.from({ length: rocket ? 16 : 0 }, (_, i) => {
    const mesh = new T.Mesh(puff, paint(i % 2 ? 0x90867d : 0xd9c9b7, true));
    group.add(mesh);
    return mesh;
  });
  const shock = rocket ? new T.Mesh(wave, paint(0xffce99)) : undefined;
  if (shock) {
    shock.material.side = T.DoubleSide;
    shock.rotation.x = -Math.PI / 2;
    group.add(shock);
  }
  const billows = Array.from({ length: rocket ? 17 : 0 }, (_, i) => {
    const angle = i * 2.4,
      r = 0.48 + 1.65 * Math.abs(Math.sin(i * 17));
    const v = new V(
      r * Math.sin(angle),
      0.52 + 1.29 * Math.cos(i * 39),
      r * Math.cos(angle),
    );
    const mesh = new T.Mesh(puff, paint(0xffaf36, true));
    group.add(mesh);
    return { mesh, v };
  });
  return {
    draw(t: number, d: number, after: number, hit: boolean) {
      const at = path(d);
      const tangent = path(d + 0.03)
        .sub(at)
        .normalize();
      if (round) {
        round.visible = !after;
        round.position.copy(at);
        round.quaternion.setFromUnitVectors(forward, tangent);
      }
      if (slug && shell) {
        slug.visible = !after;
        slug.position.copy(at);
        slug.quaternion.setFromUnitVectors(up, tangent);
        const age = t - (sniper ? 0.3 : 0.015);
        shell.visible = age > 0 && age < 0.49;
        shell.position.copy(start);
        shell.position.x -= age * 1.95;
        shell.position.y += age * (1.68 - 8.5 * age);
        shell.position.z -=
          Math.min(start.z * 0.55, sniper ? 1 : 0.55) + age * 0.7;
        shell.rotation.set(5 * age, 37 * age, 24 * age);
      }
      flash.visible = trail.visible = white.visible = !scoped;
      flash.scale.setScalar(
        (bow ? 0.29 : rocket ? 1.6 : sniper ? 1.32 : 0.84) *
          (1 - S(t, 0.022, gun ? 0.073 : 0.12)),
      );
      // Keep a short streak visible even when a fast shot resolves in one frame.
      const tail = path(
        d -
          (bow
            ? 1.28
            : rocket
              ? 1.18
              : sniper
                ? 1.25
                : weapon.kind === "pistol"
                  ? 0.56
                  : 0.87),
      );
      const head = rocket ? at.clone().addScaledVector(tangent, -0.37) : at;
      const span = head.clone().sub(tail);
      const fade = 1 - S(after, 0.008, gun ? 0.045 : 0.123);
      trail.position.lerpVectors(tail, head, 0.5);
      trail.quaternion.setFromUnitVectors(up, span.clone().normalize());
      const width = rocket ? 0.088 : bow ? 0.014 : 0.009;
      trail.scale.set(width, span.length(), width);
      trail.material.opacity = fade * (bow ? 0.39 : 0.74);
      white.position.copy(trail.position);
      white.quaternion.copy(trail.quaternion);
      white.scale.copy(trail.scale).multiply(new V(0.39, 1, 0.39));
      white.material.opacity = fade;
      const impact = after > 0 && (hit || rocket);
      light.visible = core.visible = !scoped || impact;
      if (shock && weapon.kind === "rocket") {
        shock.visible = impact && after < 0.36;
        shock.position.copy(at);
        shock.scale.setScalar(
          weapon.blastRadius * (1 - (1 - Math.min(1, after / 0.36)) ** 3),
        );
        shock.material.opacity = 0.72 * (1 - S(after, 0.03, 0.35));
      }
      for (const [i, { mesh, v }] of billows.entries()) {
        const age = after - (i % 5) * 0.022;
        mesh.visible = impact && age > 0;
        if (!mesh.visible) continue;
        const spread = 1 - Math.exp(-age * 8);
        mesh.position.copy(at).addScaledVector(v, spread);
        mesh.position.y += age * age * 2.1;
        mesh.scale.setScalar(
          spread * (0.73 + 0.31 * Math.sin(i * 28) + age * 0.57),
        );
        mesh.material.color
          .setHex(i % 2 ? 0xffdf75 : 0xff8726)
          .lerp(fireTint, S(age, 0.06, 0.24))
          .lerp(sootTint, S(age, 0.14, 0.43));
        mesh.material.opacity = 0.89 * (1 - S(age, 0.18, 0.97));
      }
      const blast = rocket
        ? (3.9 + S(after, 0, 0.12) * 5.8) * (1 - S(after, 0.12, 0.55))
        : 1.1 * (1 - S(after, 0, 0.19));
      const size = impact ? blast : fade * (rocket ? 0.85 : bow ? 0.19 : 0.105);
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
        const w = (rocket ? 0.045 : 0.022) * (1 - life);
        mesh.scale.set(w, w * 5, w);
      }
      for (const [i, mesh] of smoke.entries()) {
        const age = after + 0.022 * i;
        const z = d - 0.48 - i * 0.31;
        mesh.visible = z > start.z && age < 0.43;
        if (!mesh.visible) continue;
        mesh.position.copy(path(z));
        mesh.position.y += age * (0.43 + 0.2 * Math.sin(i));
        mesh.position.x += age * 0.31 * Math.cos(i * 3);
        mesh.scale.setScalar(0.087 + age * 0.63);
        mesh.material.opacity = 0.52 * (1 - S(age, 0, 0.43));
      }
    },
    dispose() {
      group.removeFromParent();
      materials.forEach((m) => m.dispose());
    },
  };
}
