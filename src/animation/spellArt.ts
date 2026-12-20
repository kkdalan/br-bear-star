import * as T from "three";
import type { Spell } from "./spells";

const { sin, cos, PI } = Math,
  S = T.MathUtils.smoothstep;
const V = T.Vector3;
let halo: T.CanvasTexture | undefined;
export function glow() {
  if (!halo) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 128;
    const c = canvas.getContext("2d")!;
    const grad = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    for (const [t, a] of [
      [0, 1],
      [0.19, 0.82],
      [0.38, 0.37],
      [0.67, 0.09],
      [1, 0],
    ])
      grad.addColorStop(t, "rgba(255,255,255," + a + ")");
    c.fillStyle = grad;
    c.fillRect(0, 0, 128, 128);
    halo = new T.CanvasTexture(canvas);
  }
  return new T.Sprite(
    new T.SpriteMaterial({
      map: halo,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
  );
}

// All filaments, sparks and shards in a cast share geometry across casts.
const shard = new T.OctahedronGeometry(1);
const tube = new T.CylinderGeometry(1, 1, 1, 7, 1, true);
const round = new T.IcosahedronGeometry(1, 2);
const ice = new T.CylinderGeometry(0.51, 1, 1, 6, 1, false);
const verts = ice.getAttribute("position");
const colors = [];
for (let i = 0; i < verts.count; i++) {
  const y = verts.getY(i);
  // Pull the cap into a slanting point. Alternate facets catch the light.
  const peak = y > 0 && Math.hypot(verts.getX(i), verts.getZ(i)) < 0.1;
  if (peak) verts.setXYZ(i, 0, 1, 0.16);
  else verts.setY(i, y + 0.5 - (y > 0 ? 0.3 : 0));
  const col = new T.Color(
    peak
      ? 0xffffff
      : y < 0
        ? 0x7093a1
        : verts.getX(i) > 0
          ? 0xe4fafc
          : 0xa8d6dd,
  );
  colors.push(col.r, col.g, col.b);
}
ice.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
const prism = new T.MeshBasicMaterial({
  vertexColors: true,
  side: T.DoubleSide,
});
const luminous = new T.MeshBasicMaterial({
  transparent: true,
  blending: T.AdditiveBlending,
  depthWrite: false,
});
const solid = new T.MeshBasicMaterial();
const dummy = new T.Object3D(),
  tint = new T.Color(),
  up = new V(0, 1, 0),
  delta = new V();
function batch(
  parent: T.Group,
  geo: T.BufferGeometry,
  mat: T.Material,
  n: number,
) {
  const mesh = new T.InstancedMesh(geo, mat, n);
  mesh.frustumCulled = false;
  mesh.count = 0;
  parent.add(mesh);
  function add(color: number, power = 1) {
    const i = mesh.count++;
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
    mesh.setColorAt(i, tint.set(color).multiplyScalar(power));
  }
  return {
    mesh,
    dot(p: T.Vector3, r: number, color: number, power = 1) {
      dummy.position.copy(p);
      dummy.quaternion.identity();
      dummy.scale.setScalar(r);
      add(color, power);
    },
    line(a: T.Vector3, b: T.Vector3, width: number, color: number, power = 1) {
      dummy.position.lerpVectors(a, b, 0.5);
      delta.subVectors(b, a);
      dummy.scale.set(
        width,
        delta.length() * (geo === tube ? 1.04 : geo === round ? 1.14 : 0.68),
        width,
      );
      dummy.quaternion.setFromUnitVectors(up, delta.normalize());
      add(color, power);
    },
    crystal(p: T.Vector3, h: number, side: number, angle: number) {
      dummy.position.copy(p);
      dummy.rotation.set(0.26, angle, side * 0.39, "ZXY");
      dummy.scale.set(0.19 * h, h, 0.19 * h);
      add(0xffffff, 1.12);
    },
  };
}

export function spellArt(
  scene: T.Scene,
  spell: Spell,
  origin: T.Vector3,
  yaw: number,
  path: (d: number) => T.Vector3,
) {
  const group = new T.Group();
  group.name = "spell-" + spell.id;
  group.position.set(origin.x, 0, origin.z);
  group.rotation.y = yaw;
  scene.add(group);
  const flare = glow();
  flare.material.color.set(spell.color);
  group.add(flare);
  const strands = batch(group, tube, luminous, 330);
  const rays = batch(group, shard, luminous, 600);
  const body = batch(group, round, solid, 152);
  const spikes = batch(group, ice, prism, 54);
  const batches = [strands, rays, body, spikes];
  const base = new V(),
    tip = new V();
  function fire(t: number, d: number, p: T.Vector3) {
    // Each helix starts on the plasma core, tapering out into flying embers.
    body.dot(p, 0.33, 0xffe592, 3.8);
    const length = d - path(0).z;
    for (let i = 0; i < 7; i++) {
      base.copy(p);
      const outer = i % 2 === 0;
      for (let j = 1; j <= 37; j++) {
        const u = j / 37;
        const tail = u * (outer ? 1.67 : 2.38) * (1 + 0.18 * sin(t * 23 + i));
        if (tail > length) break;
        const angle = i * 2.4 + u * (outer ? 7.6 : -5.3) - t * 11;
        const r =
          (outer ? 0.42 : 0.21) *
          sin(PI * (0.38 + u * 0.57)) *
          (1 + 0.14 * sin(18 * u + i + t * 12));
        tip.copy(path(d - tail));
        tip.x += cos(angle) * r;
        tip.y += sin(angle) * r + 0.19 * u;
        const size = (outer ? 0.092 : 0.12) * (1 - u) ** 0.86;
        strands.line(
          base,
          tip,
          size,
          outer ? 0xff3304 : 0xffb00d,
          1.7 * (1 - u),
        );
        if (outer)
          body.line(
            base,
            tip,
            size * 0.69,
            u > 0.25 ? 0xff4100 : 0xff8f09,
            1.38,
          );
        base.copy(tip);
      }
    }
    for (let i = 0; i < 36; i++) {
      const u = (t * 2.8 + i * 0.618) % 1,
        theta = i * 2.4;
      if (2.4 * u > length) continue;
      base
        .copy(path(d - 2.4 * u))
        .add(tip.set(cos(theta) * u * 0.75, (sin(theta) + 0.47) * u * 0.78, 0));
      rays.line(
        base,
        tip.copy(base).addScaledVector(forward, 0.19),
        0.035 * (1 - u),
        0xff9e23,
        3,
      );
    }
  }
  const forward = new V(0, 0, 1);
  function frost(t: number, d: number) {
    for (let i = 0; i === 0 || 0.84 + i * 0.57 <= d; i++) {
      const z = Math.min(d, 0.84 + i * 0.57),
        age = t - (z - 0.84) / spell.speed;
      const h = S(age, 0, 0.085) * (1 - S(age, 0.34, 0.7));
      if (h <= 0) continue;
      const at = path(z);
      at.y -= 0.1;
      for (const side of [-1, 0, 1]) {
        const size =
          h * (side === 0 ? 1.55 : 0.84) * (1 + 0.22 * cos(i * 2.4 + side));
        base.copy(at);
        base.x += side * 0.26;
        spikes.crystal(base, size, -side, i * 2.4);
        tip.copy(base);
        tip.y += size;
        tip.x += side * 0.23;
        rays.line(base, tip, size * 0.052, 0xd3f3f7, 1.45);
        rays.dot(tip, 0.074 * h, 0xf4ffff, 2.1);
      }
      // Splinters thrown clear as the ground breaks.
      for (let j = 0; j < 6; j++) {
        const a = i + j * 2.4;
        base.set(
          cos(a) * age * 1.85,
          at.y + age * (5.4 + sin(a)) - 5 * age * age,
          z + 0.6 * age * sin(a),
        );
        rays.dot(base, 0.043 * h, 0xd3f2fa, 1.65);
      }
    }
  }
  function tornado(t: number, p: T.Vector3, d: number, fade: number) {
    const grow = (0.45 + 0.55 * S(d, 0, 1.8)) * fade;
    // Multiple conical helices with a wandering axis and isolated leaf trails.
    for (let j = 0; j < 6; j++) {
      for (let i = 0; i <= 52; i++) {
        const u = i / 52,
          a = u * 13 - t * (j % 2 ? 16 : 12) + j * 2.4;
        const r = grow * (0.12 + u * u * 0.96 + 0.09 * cos(j * 2.4));
        tip.set(
          r * cos(a) + 0.16 * u * sin(u * 6 + t * 6),
          p.y - 0.89 + grow * (u * 2.53 + 0.07 * sin(a)),
          p.z + r * sin(a) - u * u * 0.46,
        );
        if (i > 0)
          strands.line(
            base,
            tip,
            grow * (j % 2 ? 0.016 : 0.068) * sin(u * 2.98 + 0.12),
            j % 2 ? 0xceffff : 0x00eab5,
            fade * (j % 2 ? 0.85 : 0.38),
          );
        base.copy(tip);
      }
    }
    for (let i = 0; i < 48; i++) {
      const u = (0.87 * t + 0.618 * i) % 1,
        a = i * 2.4 - 14 * t;
      const r = grow * (0.45 + u * u * 1.12);
      base.set(r * cos(a), p.y - 0.87 + 2.74 * u * grow, p.z + r * sin(a));
      tip.copy(base);
      tip.x += 0.23 * sin(a);
      tip.z -= 0.23 * cos(a);
      tip.y += 0.045;
      rays.line(base, tip, 0.053, i % 3 ? 0x60ffe8 : 0xdeff67, 1.5);
    }
  }
  function bolt(t: number, d: number, fade: number) {
    const frame = Math.floor(t * 28);
    let prev = path(0);
    const launchZ = prev.z;
    for (let i = 1; i <= 42; i++) {
      const a = i * 13.47 + frame * 1.7,
        u = i / 42;
      const k = sin(PI * u) * (0.09 + 0.15 * sin(a * 17));
      const next = path(launchZ + u * (d - launchZ));
      next.x += k * cos(a * 13);
      next.y += k * sin(a * 27);
      strands.line(prev, next, 0.082, 0x8522ff, 1.3 * fade);
      strands.line(prev, next, 0.023, 0xf7eaff, 3 * fade);
      rays.dot(next, 0.056, 0xceacff, 2 * fade);
      if (i % 5 === 2) {
        base.copy(next);
        for (let j = 0; j < 6; j++) {
          tip.copy(base);
          tip.x += 0.13 * cos(a) + 0.08 * sin(a * j);
          tip.y += 0.15 * sin(a) + 0.12 * cos(j * 4);
          tip.z += Math.min(d - next.z, 0.11) * (1 - j / 6);
          rays.line(base, tip, 0.039 - j * 0.005, 0xc98aff, 1.6 * fade);
          base.copy(tip);
        }
      }
      prev = next;
    }
  }
  function burst(p: T.Vector3, u: number) {
    const size = 1 - (1 - u) ** 3;
    for (let i = 0; i < 52; i++) {
      const angle = i * 2.4,
        r = size * (0.66 + 0.66 * sin(i * 0.84) ** 2);
      tip.set(
        cos(angle) * r,
        sin(37 * i) * r + 0.3 * u - u * u * 0.44,
        sin(angle) * r,
      );
      base
        .copy(tip)
        .multiplyScalar(0.5 + u * 0.45)
        .add(p);
      tip.add(p);
      rays.line(base, tip, 0.061 * (1 - u), i % 4 ? spell.color : 0xfff9d0, 3);
    }
    for (let i = 0; i <= 48; i++) {
      const a = (i * PI) / 24;
      tip.set(
        p.x + cos(a) * size * 1.38,
        p.y + sin(a) * 0.19 * size,
        p.z + sin(a) * size * 1.38,
      );
      if (i) strands.line(base, tip, 0.027 * (1 - u), spell.color, 2);
      base.copy(tip);
    }
  }
  return {
    draw(t: number, d: number, after: number, hit: boolean) {
      for (const b of batches) b.mesh.count = 0;
      const p = path(d);
      const fade = 1 - S(after, 0.01, 0.26);
      if (spell.id === "ice") frost(t, d);
      if (spell.id === "thunder" && fade > 0) bolt(t, d, fade);
      if (spell.id === "fire") {
        if (!after) fire(t, d, p);
        else if (hit && fade > 0) {
          for (let i = 0; i < 24; i++) {
            const r = 0.55 * (1 - fade) + 0.21;
            base.set(
              p.x + r * cos(i * 2.4),
              p.y + sin(i * 41) * r + after * 1.8,
              p.z + r * sin(i * 2.4),
            );
            body.dot(base, 0.26 * fade, i % 2 ? 0xff4008 : 0xffae14, 1.45);
          }
        }
      }
      if (fade > 0 && spell.id === "wind") tornado(t, p, d, fade);
      if (spell.id === "ice") p.y += hit ? 0.88 : 0.28;
      flare.position.copy(p);
      flare.scale.setScalar(
        (spell.id === "wind" ? 3.8 : 2.7) + (hit ? 3 : 1) * S(after, 0, 0.14),
      );
      flare.material.opacity = (spell.id === "wind" ? 0.52 : 1) * fade;
      if (after && after < 0.42 && hit) burst(p, after / 0.42);
      for (const { mesh } of batches) {
        mesh.visible = mesh.count > 0;
        mesh.instanceMatrix.needsUpdate = true;
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      }
    },
    dispose() {
      group.removeFromParent();
      flare.material.dispose();
      for (const b of batches) b.mesh.dispose();
    },
  };
}
