import * as T from "three";
import { petal } from "../../items/vine";

export function driftingPetals(root: T.Object3D) {
  const pool: {
    mesh: ReturnType<typeof petal>;
    velocity: T.Vector3;
    age: number;
    size: number;
    spin: number;
  }[] = [];
  let cursor = 0;
  function release(lash: T.Object3D) {
    const world = root.parent;
    if (!world) return;
    const index = cursor++ % 64;
    const part = (pool[index] ??= {
      mesh: petal(),
      velocity: new T.Vector3(),
      age: 0,
      size: 0,
      spin: 0,
    });
    const m = part.mesh;
    m.name = "rose-petal";
    if (m.parent !== world) world.add(m);
    const joint =
      lash.children[
        Math.floor((0.16 + Math.random() * 0.83) * lash.children.length)
      ];
    world.worldToLocal(joint.getWorldPosition(m.position));
    const angle = Math.random() * Math.PI * 2;
    part.velocity.copy(m.position).sub(root.position).multiplyScalar(0.46);
    part.velocity.y = 0.78 + Math.random() * 1.65;
    part.velocity.x += Math.cos(angle) * 1.14;
    part.velocity.z += Math.sin(angle) * 1.14;
    m.rotation.set(angle, 0.4, angle * 2);
    part.spin = (index % 2 ? 1 : -1) * (3 + Math.random() * 5);
    part.size = 0.078 + 0.065 * Math.random();
    m.scale.setScalar(part.size);
    part.age = 0;
  }
  function update(dt: number) {
    for (const part of pool) {
      const m = part.mesh;
      if (!m.parent) continue;
      part.age += dt;
      const t = part.age;
      if (t >= 1.36 || root.parent !== m.parent || !root.visible) {
        m.removeFromParent();
        continue;
      }
      const v = part.velocity;
      v.multiplyScalar(Math.exp(-1.6 * dt));
      v.y -= dt * 5.4;
      m.position.addScaledVector(v, dt);
      m.position.x += dt * 0.48 * Math.sin(t * 8 + part.spin);
      m.position.z += dt * 0.38 * Math.cos(t * 7 + part.spin);
      m.rotation.x += dt * part.spin;
      m.rotation.z += dt * part.spin * 0.68;
      m.scale.setScalar(
        part.size * (1 - T.MathUtils.smoothstep(t, 0.85, 1.36)),
      );
    }
  }
  return { release, update };
}
