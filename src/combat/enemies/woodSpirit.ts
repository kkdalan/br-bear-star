import * as T from "three";
import { ball, group, shape, type Point } from "../../core/shapes";
import { sequence } from "../../core/sequence";
import { boughs, leafClusters } from "../../world/botany/gnarled";
import { bark } from "../../world/forestDetail";
import { lichens } from "../../world/creatureDetail";

const S = T.MathUtils.smoothstep;
export const riseTime = 1.42,
  sweepTime = 1.52;
const grain = bark.clone();
grain.color.setHex(0xffdfae);
const shadow = new T.MeshBasicMaterial({ color: 0x100603, side: T.DoubleSide });
function hollowEyes(body: T.Group, trunk: ReturnType<typeof boughs>) {
  // Carve the sockets into a curved plate. The back of each opening is
  // recessed so the brow still has depth when seen from the side.
  const mask = new T.Shape();
  mask.moveTo(0, -0.42);
  mask.bezierCurveTo(-0.74, -0.4, -0.75, 0.6, 0, 0.67);
  mask.bezierCurveTo(0.75, 0.6, 0.74, -0.4, 0, -0.42);
  const plate = group(body, 0, 4.11, 0.32);
  function curve(geometry: T.BufferGeometry) {
    const v = geometry.attributes.position;
    for (let i = 0; i < v.count; i++) {
      const x = v.getX(i),
        y = v.getY(i);
      v.setZ(i, v.getZ(i) + 0.38 - 0.69 * x * x - 0.34 * y * y);
    }
    geometry.computeVertexNormals();
    return geometry;
  }
  for (const s of [-1, 1]) {
    const cut = new T.Shape();
    cut.moveTo(s * 0.092, -0.032);
    cut.bezierCurveTo(s * 0.137, 0.11, s * 0.255, 0.265, s * 0.491, 0.285);
    cut.quadraticCurveTo(s * 0.454, 0.067, s * 0.324, 0.041);
    cut.lineTo(s * 0.273, 0.045);
    cut.quadraticCurveTo(s * 0.182, 0.025, s * 0.092, -0.032);
    mask.holes.push(cut);
    shape(plate, curve(new T.ShapeGeometry(cut)), shadow).name = "枯木精眼窩";
    trunk.grow(
      0.055,
      0.008,
      [s * 0.071, 4.13, 0.8],
      [s * 0.175, 4.33, 0.78],
      [s * 0.37, 4.48, 0.659],
      [s * 0.54, 4.51, 0.473],
      [s * 0.74, 4.74, 0.26],
    );
    trunk.grow(
      0.032,
      0.008,
      [s * 0.114, 4.05, 0.785],
      [s * 0.29, 4.095, 0.72],
      [s * 0.44, 4.165, 0.631],
      [s * 0.527, 4.34, 0.481],
    );
    trunk.grow(
      0.08,
      0.01,
      [s * 0.084, 4.26, 0.714],
      [s * 0.203, 4.479, 0.685],
      [s * 0.309, 4.56, 0.55],
      [s * 0.41, 4.98, 0.37],
    );
  }
  const face = new T.ExtrudeGeometry(mask, {
    depth: 0.112,
    bevelThickness: 0.016,
    bevelSize: 0.012,
    bevelSegments: 2,
    curveSegments: 16,
  });
  shape(plate, curve(face), grain);
}
export function woodSpirit(body: T.Group, seed: number) {
  const rand = sequence(seed);
  const trunk = boughs(body, grain, rand);
  trunk.grow(
    0.43,
    0.28,
    [0, 0.11, 0],
    [-0.11, 1.39, -0.13],
    [0.14, 2.53, 0.03],
    [0, 3.51, 0.1],
    [0, 4.76, 0.31],
  );
  for (let i = 0; i < 11; i++) {
    const a = i * 2.4,
      x = Math.cos(a),
      z = Math.sin(a);
    trunk.grow(
      0.014,
      0.18,
      [x * (1 + rand()), -0.18, z * 1.32],
      [x * 0.7, 0.19, z * 0.68],
      [x * 0.32 - 0.1, 1.42, z * 0.31 - 0.1],
      [x * 0.27 + 0.14, 2.48, z * 0.3],
      [x * 0.5, 3.39, z * 0.34 + 0.09],
      [x * 0.22, 4.18, z * 0.18 + 0.3],
    );
  }
  // Sloped eye sockets, split brow and splintered, hanging jaw.
  ball(body, bark, 0, 4.14, 0.243, 0.51, 0.72, 0.328);
  hollowEyes(body, trunk);
  trunk.grow(
    0.13,
    0.016,
    [0, 4.56, 0.63],
    [-0.05, 4.12, 0.81],
    [0, 3.97, 1.01],
    [0.04, 3.85, 0.89],
  );
  ball(body, 0x201611, 0, 3.83, 0.69, 0.26, 0.088, 0.065);
  for (const s of [-1, 1]) {
    trunk.grow(
      0.11,
      0.01,
      [s * 0.37, 4.05, 0.62],
      [s * 0.26, 3.93, 0.79],
      [s * 0.1, 3.92, 0.81],
      [0, 3.99, 0.86],
    );
    for (let i = 0; i < 4; i++) {
      const x = s * (0.06 + 0.097 * i);
      trunk.grow(
        0.08,
        0.006,
        [x * 1.13, 3.82 + i * 0.047, 0.64],
        [x, 3.72, 0.75],
        [x * 1.17, 3.53, 0.75],
        [x * 0.86, 3.14 + rand() * 0.29, 0.81],
      );
    }
    trunk.grow(
      0.27,
      0.19,
      [0, 3.26, 0],
      [s * 0.45, 3.49, 0.13],
      [s * 0.83, 3.54, 0.1],
    );
    lichens(body, 0.45 * s, 3.32, 0.42, 0.29);
  }
  const tips: Point[] = [];
  for (let i = 0; i < 10; i++) {
    const a = i * 2.4,
      x = Math.cos(a),
      z = Math.sin(a),
      y = 4.98 + rand() * 0.93;
    const fork: Point = [x * 0.66, y - 0.39, z * 0.63];
    const top: Point = [x * (0.65 + rand() * 0.63), y, z * 0.91];
    trunk.grow(
      0.135,
      0.008,
      [x * 0.27, 4.31, 0.22 + z * 0.22],
      fork,
      [x * 0.78, y - 0.08, z * 0.58],
      top,
    );
    trunk.grow(
      0.056,
      0.004,
      fork,
      [x * 1.12, y - 0.41, z * 0.81],
      [x * 1.51, y - 0.14, z],
    );
    tips.push(top);
  }
  trunk.finish();
  leafClusters(body, rand, tips, 310, 0.74);
  const arms = [-1, 1].map((s) => {
    const upper = group(body, s * 0.8, 3.5, 0.11),
      elbow = group(upper, 0, 0, 2.18);
    const limb = boughs(upper, grain, rand),
      claw = boughs(elbow, bark, rand);
    limb.grow(
      0.24,
      0.17,
      [0, 0, 0],
      [s * 0.1, 0.13, 0.46],
      [-s * 0.09, 0.03, 1.29],
      [0, 0, 2.18],
    );
    limb.grow(
      0.13,
      0.015,
      [s * 0.12, 0, 0],
      [s * 0.08, 0.21, 0.83],
      [0, 0.13, 1.67],
      [s * 0.19, 0.18, 2.56],
    );
    limb.finish();
    claw.grow(
      0.205,
      0.108,
      [0, 0, -0.1],
      [s * 0.14, 0.09, 0.54],
      [0, -0.05, 1.7],
      [0, 0, 2.39],
    );
    for (let i = -1; i <= 1; i++) {
      claw.grow(
        0.098,
        0.004,
        [0.067 * i, 0, 1.58],
        [0.14 * i, 0.03, 2.21],
        [0.31 * i, 0.14, 2.91],
        [0.41 * i, -0.14, 3.54 - 0.21 * Math.abs(i)],
      );
    }
    claw.grow(
      0.1,
      0.006,
      [0, 0, 0.71],
      [s * 0.32, 0.22, 1.18],
      [s * 0.52, 0.27, 1.61],
    );
    claw.finish();
    leafClusters(
      upper,
      rand,
      [
        [0, 0.12, 0.27],
        [0, 0.04, 1.91],
      ],
      42,
      0.43,
    );
    return { s, upper, elbow };
  });
  const dirt = new T.InstancedMesh(new T.DodecahedronGeometry(1), bark, 35);
  body.parent!.add(dirt);
  const piece = new T.Object3D(),
    fore = new T.Quaternion(),
    angles = new T.Euler();
  const line = new T.Line3(),
    near = new T.Vector3(),
    chest = new T.Vector3();
  let shoulderPitch = 0,
    forearmPitch = 0,
    extension = 1;
  // Lock the target elevation along with the heading. On the forest hillside
  // the hero can be two metres below the roots even at melee distance.
  function aim(distance: number, offsetY: number) {
    const drop = 3.5 - 1.02 - offsetY;
    shoulderPitch = T.MathUtils.clamp(
      Math.atan2(drop, distance) + 0.32,
      0.15,
      1.54,
    );
    const forward = Math.max(0.46, distance - 2.18 * Math.cos(shoulderPitch));
    const down = drop - 2.18 * Math.sin(shoulderPitch);
    forearmPitch = Math.atan2(down, forward);
    extension = T.MathUtils.clamp(
      (Math.hypot(forward, down) + 0.2) / 3.54,
      1,
      1.58,
    );
  }
  function pose(time: number, rise: number, t: number, turn: number) {
    const up = S(rise, 0, riseTime);
    dirt.visible = up < 1;
    if (dirt.visible) {
      for (let i = 0; i < dirt.count; i++) {
        const a = i * 2.4,
          u = S(rise, 0.08 + (i % 7) * 0.068, 1.01 + (i % 7) * 0.064),
          r = 0.24 + u * (1 + (i % 3) * 0.53);
        piece.position.set(
          Math.cos(a) * r,
          4 * u * (1 - u) * (0.45 + (i % 5) * 0.18) - 0.17,
          Math.sin(a) * r,
        );
        piece.rotation.set(7 * u, a, 5 * u);
        piece.scale.setScalar(0.046 + (i % 5) * 0.024);
        piece.updateMatrix();
        dirt.setMatrixAt(i, piece.matrix);
      }
      dirt.instanceMatrix.needsUpdate = true;
      dirt.frustumCulled = false;
    }
    body.position.y = -6.9 * (1 - up) + 0.028 * Math.sin(time * 3);
    const load = S(t, 0, 0.62) * (1 - S(t, 1.06, sweepTime)),
      swing = S(t, 0.62, 1.06);
    body.rotation.x = 0.17 * (1 - up) + load * (0.17 * swing - 0.07);
    body.rotation.z =
      0.013 * Math.sin(time * 2) * up + 0.09 * (1 - up) * Math.sin(rise * 15);
    for (const { s, upper, elbow } of arms) {
      const k = (turn % 2 ? 1 : -1) === s ? load : 0;
      const angle = (idle: number, strike: number) =>
        T.MathUtils.lerp(idle, strike, k);
      upper.rotation.set(
        angle(
          1.08 + 0.05 * Math.sin(time * 2 + s),
          T.MathUtils.lerp(0.18, shoulderPitch, S(t, 0.6, 0.84)),
        ),
        s * angle(1.23, 1.58 - 2.71 * swing),
        0,
        "YXZ",
      );
      fore.setFromEuler(
        angles.set(
          angle(
            0.39 + 0.04 * Math.sin(time * 3 + s),
            T.MathUtils.lerp(-0.58, forearmPitch, S(t, 0.63, 0.84)),
          ),
          s * angle(0.44, 1.4 - 2.52 * swing),
          0,
          "YXZ",
        ),
      );
      elbow.scale.z = angle(1, extension);
      elbow.quaternion.copy(upper.quaternion).invert().multiply(fore);
    }
  }
  function touches(hero: T.Vector3, turn: number) {
    const { elbow, upper } = arms[turn % 2];
    chest.copy(hero).y += 1.02;
    upper.getWorldPosition(line.start);
    elbow.getWorldPosition(line.end);
    line.closestPointToPoint(chest, true, near);
    if (near.distanceToSquared(chest) < 0.78 ** 2) return true;
    line.start.copy(line.end);
    elbow.localToWorld(line.end.set(0, 0, 3.54));
    line.closestPointToPoint(chest, true, near);
    return near.distanceToSquared(chest) < 0.87 ** 2;
  }
  return { aim, pose, touches };
}
