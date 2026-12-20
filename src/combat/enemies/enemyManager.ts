import * as T from "three";
import type { Actor } from "../../characters/controller";
import type { Enemy, EnemySpawn } from "./types";

export function enemyManager(
  scene: T.Scene,
  camera: T.Camera,
  notify: (text: string) => void,
  spawns: readonly EnemySpawn[],
) {
  const homes = spawns.map((s) => s.home);
  const pack: Enemy[] = [];
  const created = new Set<EnemySpawn>();
  function loadNearby(a: Actor, visibility: number) {
    // Build only nearby patches. The rest of the world costs no meshes or draw calls.
    for (const spawn of spawns) {
      const { home, create } = spawn;
      if (home.distanceToSquared(a.pos) > visibility ** 2 || created.has(spawn))
        continue;
      created.add(spawn);
      pack.push(create(scene, camera, home, (pack.length * 0.397) % 1, notify));
    }
  }
  return {
    pack,
    homes,
    loadNearby,
    release() {
      for (const m of pack) if (m.locked) m.release();
    },
    reset() {
      for (const m of pack) if (m.root.visible || !m.hp) m.reset();
    },
    tick(
      a: Actor,
      dt: number,
      others: readonly T.Vector3[],
      target: Enemy | undefined,
      visibility: number,
    ) {
      for (const m of pack) m.tick(a, dt, others, m === target, visibility);
    },
  };
}
