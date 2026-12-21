import * as T from "three";
import type { Friend } from "../characters/friends";

function windLines() {
  const group = new T.Group();
  group.name = "dash-wind";
  const mat = new T.MeshBasicMaterial({
    color: 0xe7fcff,
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
  });
  // Three tapered helical ribbons, each trailed by a fine slipstream.
  for (let i = 0; i < 6; i++) {
    const fine = i % 2;
    const phase = (Math.floor(i / 2) * Math.PI * 2) / 3 + fine * 0.23;
    const points: number[] = [],
      indices: number[] = [];
    for (let j = 0; j <= 56; j++) {
      const t = j / 56,
        theta = phase - 2 * Math.PI * 1.12 * t;
      const radius = 0.61 + 0.31 * Math.sin(t * Math.PI * 0.8) + fine * 0.045;
      const w = (fine ? 0.014 : 0.054) * Math.sin(Math.PI * t);
      for (const sign of [-1, 1]) {
        const r = radius + sign * w * 0.45;
        points.push(
          r * Math.cos(theta),
          r * Math.sin(theta),
          0.16 - t * (1.07 - 0.06 * (i % 3)) + sign * w * 0.28,
        );
      }
      const k = j * 2;
      if (j) indices.push(k - 2, k - 1, k, k, k - 1, k + 1);
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(points, 3));
    geo.setIndex(indices);
    group.add(new T.Mesh(geo, mat));
  }
  return { group, mat };
}

function echoes(f: Friend) {
  // Reuse only the underlying body meshes, excluding fur, equipment and the rig.
  const sources = [
    f.head.getObjectByName("plush-skull") ??
      f.head.getObjectByProperty("type", "Mesh"),
    f.torso.getObjectByName("natural-coat"),
    ...f.arms.map((a) => a.getObjectByName("natural-coat")),
    ...[...f.ears, ...f.legs, ...f.paws].map((p) =>
      p.getObjectByProperty("type", "Mesh"),
    ),
  ].filter((m): m is T.Mesh => m instanceof T.Mesh);
  return Array.from({ length: 3 }, () => {
    const group = new T.Group();
    group.name = "dodge-echo";
    const mat = new T.MeshBasicMaterial({
      color: 0xaeefff,
      transparent: true,
      depthWrite: false,
    });
    const meshes = sources.map((s) => {
      const m = new T.Mesh(s.geometry, mat);
      m.matrixAutoUpdate = false;
      group.add(m);
      return m;
    });
    return {
      group,
      mat,
      born: -1,
      capture() {
        sources.forEach((s, i) => {
          s.updateWorldMatrix(true, false);
          meshes[i].matrix.copy(s.matrixWorld);
          meshes[i].matrixWorldNeedsUpdate = true;
        });
        f.root.parent?.add(group);
      },
    };
  });
}

export function dodgeTrail(f: Friend) {
  let wind: ReturnType<typeof windLines> | undefined,
    ghosts: ReturnType<typeof echoes> | undefined;
  const origin = new T.Vector3();
  let next = 0;
  function clear() {
    wind?.group.removeFromParent();
    ghosts?.forEach((g) => {
      g.group.removeFromParent();
      g.born = -1;
    });
  }
  return {
    clear,
    start(dir: T.Vector3, dash: boolean) {
      clear();
      origin.copy(f.root.position);
      next = 0;
      if (dash) {
        wind ??= windLines();
        wind.group.rotation.y = Math.atan2(dir.x, dir.z);
        wind.mat.opacity = 0;
        f.root.parent?.add(wind.group);
      } else ghosts ??= echoes(f);
    },
    update(t: number, dash: boolean, spin: number) {
      const pos = f.root.position,
        d = Math.hypot(pos.x - origin.x, pos.z - origin.z);
      if (dash && wind) {
        wind.group.position.copy(pos);
        wind.group.position.y += 1.36 * f.root.scale.y;
        wind.group.rotation.z = spin;
        wind.group.scale.x = wind.group.scale.y = f.root.scale.y / 0.7;
        wind.group.scale.z = Math.min(d, 3.45);
        wind.mat.opacity =
          0.72 * Math.min(1, d) * (1 - T.MathUtils.smoothstep(t, 0.12, 0.3));
      } else if (ghosts) {
        if (next < ghosts.length && d > 0.045 + next * 0.67) {
          const g = ghosts[next++];
          g.capture();
          g.born = t;
        }
        for (const g of ghosts) {
          if (g.born < 0) continue;
          const age = (t - g.born) / 0.19;
          g.mat.opacity = 0.29 * Math.max(0, 1 - age) ** 1.4;
          if (age >= 1) g.group.removeFromParent();
        }
      }
    },
  };
}
