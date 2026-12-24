import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { group, shape, type Point } from "../../core/shapes";
import { texture } from "../../render/grain";

// The wet ridges pick up blue light from the screens, while the undersides
// and the thinner cuticle around the joints show through in reddish brown.
function carapace() {
  const m = texture(0xffffff, 0.28, 0.32, 0.37);
  m.vertexColors = true;
  const finish = m.onBeforeCompile;
  m.onBeforeCompile = (s, r) => {
    finish(s, r);
    s.fragmentShader = s.fragmentShader.replace(
      "#include <opaque_fragment>",
      `
      vec3 look=normalize(vViewPosition);
      vec3 ray=reflect(-look,normal);
      float lip=pow(1.-abs(dot(normal,look)),3.);
      float gloss=pow(max(0.,1.-abs(ray.y-.7*ray.x-.34)),15.);
      outgoingLight+=vec3(.21,.31,.43)*(.65*lip+.38*gloss)*(.82+grit.y*.38);
      #include <opaque_fragment>`,
    );
  };
  m.customProgramCacheKey = () => "scorpion-cuticle";
  return m;
}
const shell = 0x1b2028,
  edge = 0x3a3034,
  cord = 0x702d1c,
  ebony = 0x0e0e17;
type Sample = [number, number, number, number];

// Merge everything rigid on a joint so that all ten animals can share
// the same articulated mesh, including the small teeth and sensory hairs.
class Plates {
  private parts: T.BufferGeometry[] = [];
  private add(g: T.BufferGeometry, c: number) {
    const tint = new T.Color(c);
    const rgb = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < rgb.length; i += 3) tint.toArray(rgb, i);
    g.setAttribute("color", new T.BufferAttribute(rgb, 3));
    this.parts.push(g);
  }
  oval(c: number, center: Point, scale: Point, angle = 0, segments = 12) {
    const g = new T.SphereGeometry(1, segments, Math.max(5, segments / 2));
    g.scale(...scale)
      .rotateX(angle)
      .translate(...center);
    this.add(g, c);
  }
  // A swept taper lets the tips curve to a point without gaps at the joints.
  hook(c: number, path: Sample[], n = 7, sides = 7) {
    const curve = new T.CatmullRomCurve3(
      path.map(([x, y, z]) => new T.Vector3(x, y, z)),
    );
    const g = new T.TubeGeometry(curve, n, 1, sides);
    const p = g.attributes.position,
      v = new T.Vector3();
    for (let i = 0; i <= n; i++) {
      const t = curve.getUtoTmapping(i / n, 0),
        d = t * (path.length - 1);
      const k = Math.min(path.length - 2, Math.floor(d));
      const radius = T.MathUtils.lerp(path[k][3], path[k + 1][3], d - k);
      const mid = curve.getPoint(t);
      for (let j = 0; j <= sides; j++) {
        const index = i * (sides + 1) + j;
        v.fromBufferAttribute(p, index)
          .sub(mid)
          .multiplyScalar(radius)
          .add(mid);
        p.setXYZ(index, v.x, v.y, v.z);
      }
    }
    g.computeVertexNormals();
    this.add(g, c);
  }
  mount(parent: T.Group, mat: T.Material) {
    shape(parent, mergeGeometries(this.parts), mat);
  }
}

function build() {
  const mat = carapace();
  const root = new T.Group(),
    body = group(root, 0, 0.41, 0),
    trunk = new Plates();
  body.name = "thorax";
  trunk.oval(0x361c1b, [0, -0.035, -0.145], [0.422, 0.253, 0.87], 0, 22);
  // Seven overlapping tergites with a double row of dorsal granules.
  for (let i = 0; i < 7; i++) {
    const z = 0.14 - i * 0.165,
      f = 1 - 0.014 * (i - 2) ** 2;
    trunk.oval(
      i % 2 ? 0x252937 : shell,
      [0, 0, z],
      [0.475 * f, 0.302 * f, 0.204],
      -0.18,
      22,
    );
    for (const s of [-1, 1]) {
      trunk.oval(
        edge,
        [s * 0.426 * f, -0.006, z],
        [0.068 * f, 0.112, 0.125],
        -0.14,
      );
      for (let k = 0; k < 4; k++) {
        const x = 0.1 + 0.086 * k;
        trunk.oval(
          0x42383b,
          [s * x * f, 0.299 * f * Math.sqrt(1 - (x / 0.485) ** 2), z + 0.036],
          [0.024, 0.022, 0.034],
          0,
          7,
        );
      }
    }
  }
  trunk.oval(0x202633, [0, 0.014, 0.455], [0.462, 0.311, 0.48], 0.125, 24);
  for (const s of [-1, 1]) {
    trunk.hook(edge, [
      [s * 0.367, 0.083, 0.656, 0.04],
      [s * 0.237, 0.226, 0.67, 0.05],
      [s * 0.108, 0.302, 0.47, 0.021],
    ]);
    trunk.oval(ebony, [s * 0.075, 0.3, 0.506], [0.065, 0.055, 0.064]);
    for (let i = 0; i < 3; i++)
      trunk.oval(
        0x170e10,
        [s * (0.228 + i * 0.052), 0.144, 0.783 - i * 0.054],
        [0.038, 0.045, 0.039],
      );
    trunk.oval(edge, [s * 0.103, -0.068, 0.87], [0.12, 0.12, 0.163]);
    trunk.hook(cord, [
      [s * 0.13, -0.025, 0.94, 0.059],
      [s * 0.123, -0.08, 1.057, 0.046],
      [s * 0.055, -0.119, 1.093, 0.003],
    ]);
  }
  trunk.mount(body, mat);
  for (const side of [-1, 1]) {
    // Mirror the paired appendages about the sagittal plane.
    const half = group(root);
    half.scale.x = side;
    for (let i = 0; i < 4; i++) {
      const leg = group(half, 0.337, 0.353, 0.34 - i * 0.26);
      leg.name = "leg" + side + ":" + i;
      const a = new Plates(),
        s = 0.46 - i * 0.337,
        k = 0.48 + 0.1 * Math.sin(i),
        q = 0.904 - 0.026 * i;
      a.hook(shell, [
        [0, 0, 0, 0.076],
        [0.22, 0.031, s * 0.36, 0.11],
        [k, 0.257, s * 0.73, 0.059],
      ]);
      a.oval(cord, [k, 0.257, s * 0.73], [0.081, 0.068, 0.067]);
      a.hook(
        0x27222b,
        [
          [k, 0.257, s * 0.73, 0.052],
          [k + 0.13, 0.199, s * 0.86, 0.082],
          [q, -0.168, s * 1.29, 0.048],
        ],
        8,
      );
      a.hook(0x542421, [
        [q, -0.15, s * 1.29, 0.046],
        [q + 0.019, -0.283, s * 1.39, 0.041],
        [q + 0.083, -0.333, s * 1.54, 0.022],
        [q + 0.149, -0.346, s * 1.57, 0.002],
      ]);
      for (let j = 0; j < 3; j++)
        a.hook(
          edge,
          [
            [q - 0.03, -0.13 - 0.044 * j, s * 1.35, 0.009],
            [q + 0.122, -0.108 - 0.068 * j, s * 1.41, 0.001],
          ],
          2,
          4,
        );
      a.mount(leg, mat);
    }
    const claw = group(half, 0.35, 0.37, 0.582);
    claw.name = "claw" + side;
    const arm = new Plates();
    arm.hook(
      edge,
      [
        [0, 0, 0, 0.131],
        [0.317, 0.039, 0.032, 0.162],
        [0.488, 0.015, 0.291, 0.112],
      ],
      9,
      10,
    );
    arm.oval(cord, [0.474, 0.022, 0.304], [0.123, 0.128, 0.095]);
    arm.oval(0x2e1e23, [0.432, 0.068, 0.574], [0.285, 0.211, 0.365], -0.13, 22);
    arm.hook(
      ebony,
      [
        [0.589, 0.047, 0.677, 0.135],
        [0.612, 0.056, 0.963, 0.099],
        [0.521, 0.115, 1.18, 0.047],
        [0.421, 0.127, 1.224, 0.002],
      ],
      12,
      10,
    );
    for (let i = 0; i < 6; i++) {
      const z = 0.826 + i * 0.047;
      arm.hook(
        edge,
        [
          [0.56, 0.078, z, 0.034],
          [0.445, 0.087, z + 0.032, 0.003],
        ],
        3,
        5,
      );
    }
    for (let i = 0; i < 5; i++)
      for (let j = 0; j < 6; j++) {
        const x = (i - 2) * 0.095,
          z = (j - 2.5) * 0.082;
        const h = Math.sqrt(
          Math.max(0, 1 - (x / 0.285) ** 2 - (z / 0.365) ** 2),
        );
        arm.oval(
          edge,
          [0.432 + x, 0.068 + 0.204 * h + 0.13 * z, 0.57 + z],
          [0.025, 0.025, 0.026],
          0,
          6,
        );
      }
    arm.mount(claw, mat);
    const finger = group(claw, 0.298, 0.107, 0.781);
    finger.name = "finger" + side;
    const movable = new Plates();
    movable.hook(
      shell,
      [
        [0, 0, 0, 0.096],
        [-0.053, 0.025, 0.164, 0.076],
        [-0.019, 0.054, 0.326, 0.042],
        [0.09, 0.049, 0.413, 0.003],
      ],
      12,
      9,
    );
    for (let i = 0; i < 5; i++)
      movable.hook(
        edge,
        [
          [0, 0.027, 0.052 + i * 0.049, 0.028],
          [0.08, 0.021, 0.069 + i * 0.049, 0.002],
        ],
        3,
        5,
      );
    movable.mount(finger, mat);
  }
  let hinge = group(body, 0, 0.02, -0.878);
  for (let i = 0; i < 5; i++) {
    hinge.name = "tail" + i;
    const b = new Plates(),
      r = 0.155 - i * 0.008;
    b.oval(cord, [0, 0.015, 0], [r * 0.78, 0.139, r * 0.77]);
    b.hook(
      i % 2 ? shell : 0x30242a,
      [
        [0, 0.026, 0, r * 0.72],
        [0, 0.144, -0.015, r],
        [0, 0.333, 0, r * 0.89],
        [0, 0.448, 0, r * 0.59],
      ],
      8,
      12,
    );
    for (const s of [-1, 1])
      for (let k = 0; k < 5; k++)
        b.oval(
          edge,
          [s * r * 0.68, 0.115 + 0.053 * k, -r * 0.68],
          [0.03, 0.033, 0.042],
          0,
          7,
        );
    b.mount(hinge, mat);
    hinge = group(hinge, 0, 0.439, 0);
  }
  const sting = new Plates();
  sting.oval(0x743622, [0, 0.117, 0], [0.142, 0.213, 0.142], 0.25, 18);
  sting.hook(
    0x3b1c16,
    [
      [0, 0.204, 0.036, 0.12],
      [0, 0.334, 0.139, 0.076],
      [0, 0.416, 0.292, 0.042],
      [0, 0.393, 0.437, 0.002],
    ],
    14,
    11,
  );
  sting.mount(hinge, mat);
  group(hinge, 0, 0.393, 0.437).name = "venom-tip";
  return root;
}

let pattern: T.Group | undefined;
export function scorpion(parent: T.Object3D) {
  const root = (pattern ??= build()).clone();
  parent.add(root);
  root.name = "黑甲毒蠍";
  const node = (name: string) => root.getObjectByName(name)!;
  const body = node("thorax"),
    tip = node("venom-tip");
  const legs = [-1, 1].flatMap((s) =>
    Array.from({ length: 4 }, (_, i) => node("leg" + s + ":" + i)),
  );
  const claws = [-1, 1].map((s) => ({
    arm: node("claw" + s),
    finger: node("finger" + s),
  }));
  const bends = [-0.74, -0.24, 0.27, 0.87, 1.47];
  const tail = bends.map((_, i) => node("tail" + i));
  const bulb = shape(
    tip,
    new T.SphereGeometry(1, 12, 8),
    new T.MeshStandardMaterial({
      color: 0x98b72b,
      emissive: 0x698324,
      roughness: 0.1,
    }),
  );
  bulb.castShadow = false;
  return {
    root,
    tip,
    pose(t: number, phase: number, pace: number, wind: number, strike: number) {
      body.position.y = 0.41 + 0.014 * Math.sin(phase * 2) * pace;
      body.rotation.z = 0.032 * Math.sin(phase) * pace;
      legs.forEach((leg, i) => {
        const a = phase + Math.PI * ((i % 2) + Number(i >= 4)) + 0.35 * (i % 4);
        leg.rotation.y = 0.32 * Math.sin(a) * pace;
        leg.rotation.z = 0.145 * Math.max(0, Math.cos(a)) * pace;
      });
      claws.forEach(({ arm, finger }, i) => {
        arm.rotation.y =
          0.08 * Math.sin(phase + 3.14 * i) - 0.15 * wind + 0.12 * strike;
        arm.rotation.x =
          -0.13 - 0.11 * Math.cos(t * 3 + i * 4) - 0.18 * wind + 0.11 * strike;
        finger.rotation.y =
          -0.29 + 0.22 * Math.cos(t * 4 + 2 * i) - 0.32 * wind;
      });
      // Individual joint angles preserve the length and attachment of the sting.
      tail.forEach((h, j) => {
        h.rotation.x =
          bends[j] -
          (bends[j - 1] ?? 0) +
          0.034 * Math.sin(t * 2.2 - j * 0.42) +
          (j === 0 ? -0.22 * wind + 0.47 * strike : 0);
        h.rotation.z = j === 0 ? 0.13 * Math.sin(t * 1.7) * (1 - wind) : 0;
      });
      bulb.visible = wind > 0 || strike > 0;
      const r = 0.025 + 0.073 * wind + 0.023 * strike;
      bulb.scale.set(r, r * (1 + 0.59 * wind), r);
    },
  };
}
