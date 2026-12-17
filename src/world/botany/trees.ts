import * as T from "three";
import { group } from "../../core/shapes";
import { cherry, heightAt, trees } from "../layout";
import { Kit, offset, pos } from "./pieces";

const bark = [0x624435, 0x785343, 0x835d48, 0x553b31];
const jade = [0x1c5343, 0x2c6d50, 0x3c864e, 0x589c4a, 0x7eb34e, 0xa4c95e];
const pink = [0xe892a9, 0xfdaec2, 0xffd0d8, 0xffeee9, 0xe27893, 0xf7bfd2];
const tau = Math.PI * 2;

// A branch is a chain of tapered pieces with a short collar at the joint.
function bough(kit: Kit, a: T.Vector3, b: T.Vector3, r: number, tone: number) {
  kit.rod(a, b, r, bark[tone % 4], "limb");
  const end = a.clone().lerp(b, 0.91);
  kit.rod(end, b, r * 0.82, bark[(tone + 1) % 4], "joint");
}
function fan(
  kit: Kit,
  base: T.Vector3,
  yaw: number,
  size: number,
  sakura: boolean,
  rand: () => number,
) {
  const woody = sakura ? 0x775142 : 0x365e3d;
  const start = base.clone();
  const tip = offset(start, yaw, 0.78 * size, 0.21 * size);
  const girth = 0.063 * size;
  kit.rod(start, tip, girth, woody);
  for (let j = 0; j < 3; j++) {
    const hub = start.clone().lerp(tip, 0.24 + j * 0.38);
    const radius = (j === 2 ? 0.33 : 0.39) * size;
    // Lower, older fans are blue-green. Young tips face the open sky.
    const sky = T.MathUtils.clamp((base.y - 2.45) / 2.5, 0, 1);
    const leafColor = () =>
      jade[Math.min(5, Math.floor(rand() * 3.45 + sky * 1.55 + j * 0.48))];
    for (const side of [-1, 1]) {
      const direction = yaw + side * (0.87 + (2 - j) * 0.23);
      const node = offset(hub, direction, radius, 0.067 * size);
      const color = leafColor();
      if (sakura) {
        kit.rod(hub, node, 0.032 * size, woody);
        kit.leaf(
          hub,
          direction + 0.29,
          0.32,
          0.44 * size,
          0.18 * size,
          rand() < 0.5 ? 0xb86472 : 0xec98af,
        );
        kit.flower(
          node,
          (0.148 + 0.078 * rand()) * size,
          pink[Math.floor(rand() * pink.length)],
          direction,
          0.24 + rand() * 1.43,
          rand() < 0.48 ? 0xc8526d : 0xef9b40,
        );
        if (j === 1)
          kit.flower(
            offset(node, direction + 0.91, 0.16 * size, 0.16 * size),
            0.158 * size,
            0xffe7e7,
            direction,
            0.53,
            0xe96a8f,
          );
      } else {
        kit.leaf(
          hub,
          direction,
          0.12 + 0.29 * rand(),
          radius * 1.6,
          0.33 * size,
          color,
          (rand() - 0.5) * 0.42,
        );
        const pad = offset(hub, direction, 0.25 * size, 0.115 * size);
        kit.add("joint", color, pad, 0.142 * size, 0.073 * size, 0.142 * size);
        kit.add(
          "stud",
          color,
          offset(pad, 0, 0, 0.035 * size),
          0.084 * size,
          0.077 * size,
          0.084 * size,
        );
        kit.leaf(
          hub,
          direction - 0.4 * side,
          -0.29 + rand() * 0.17,
          radius * 1.37,
          0.33 * size,
          leafColor(),
        );
      }
    }
  }
  if (!sakura) kit.leaf(tip, yaw, 0.24, 0.5 * size, 0.35 * size, 0x8eae44);
  else kit.flower(tip, 0.213 * size, 0xffcbda, yaw, 1.36, 0xf25883);
  kit.add(
    "stud",
    sakura ? 0xffa8c2 : 0x4e803f,
    base,
    0.097 * size,
    0.094 * size,
    0.097 * size,
  );
}

export function plantTrees(scene: T.Scene) {
  for (const [x, z] of trees) {
    const sakura = cherry(x, z);
    const root = group(scene, x, heightAt(x, z), z);
    root.name = sakura ? "flowering-cherry" : "jade-pine";
    root.userData.occluder = {
      radius: 2.93,
      base: 1.95,
      trunk: 0.82,
      top: 6.15,
    };
    assembleTree(
      root,
      sakura,
      Math.abs(23 + x * 1993 + z * 883),
      (dx, dz) => heightAt(x + dx, z + dz) - root.position.y,
    );
  }
}

function assembleTree(
  root: T.Group,
  sakura: boolean,
  seed: number,
  ground: (x: number, z: number) => number,
) {
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const kit = new Kit();
  const yaw = rand() * tau;
  const spread = 0.91 + rand() * 0.18;
  const crownHeight = 0.92 + 0.14 * rand();
  const bottom = pos(0, -0.25, 0),
    knee = offset(bottom, yaw, 0.185, 0.99);
  const fork = offset(knee, yaw + 2.79, 0.39, 1.04),
    bend = offset(fork, yaw + 0.3, 0.52, 0.86);
  const top = offset(bend, yaw + 3.52, 0.45, 1.22);
  bough(kit, bottom, knee, 0.489, 0);
  bough(kit, knee, fork, 0.385, 2);
  bough(kit, fork, bend, 0.296, 1);
  bough(kit, bend, top, 0.223, 0);
  // Squared bark sections interlock at the bends. A visible pin joins each fork.
  const turn = new T.Quaternion().setFromAxisAngle(pos(0, 1, 0), yaw);
  for (const [center, width] of [
    [knee, 0.705],
    [fork, 0.59],
    [bend, 0.465],
  ] as const) {
    kit.add("brick", 0x674635, center, width, 0.26, width, turn);
    const axis = pos(Math.sin(yaw), 0, Math.cos(yaw));
    for (const side of [-1, 1]) {
      const pivot = center.clone().addScaledVector(axis, side * width * 0.5);
      kit.add(
        "stud",
        0x8a624b,
        pivot,
        0.109,
        0.067,
        0.109,
        new T.Quaternion().setFromUnitVectors(
          pos(0, 1, 0),
          axis.clone().multiplyScalar(side),
        ),
      );
    }
  }
  for (let j = 0; j < 7; j++) {
    const a = yaw + (tau * j) / 7;
    const foot = offset(pos(), a, 0.61 + rand() * 0.3, 0.03);
    foot.y = ground(foot.x, foot.z);
    const ankle = offset(bottom, a, 0.419, 0.62);
    bough(kit, knee, ankle, 0.208, j);
    bough(kit, ankle, foot, 0.17, j + 1);
    kit.add("joint", 0x503c30, foot, 0.155, 0.142, 0.155);
    kit.add(
      "stud",
      0x6d503c,
      foot.clone().add(pos(0, 0.064, 0)),
      0.094,
      0.052,
      0.094,
    );
  }
  // Three staggered tiers form an airy, asymmetrical canopy.
  const tiers = [
    { count: 5, r: 1.96, y: 2.63 },
    { count: 4, r: 1.38, y: 3.56 },
    { count: 3, r: 0.65, y: 4.39 },
  ];
  for (const [level, tier] of tiers.entries()) {
    const branchRoot = [fork, bend, top][level];
    for (let j = 0; j < tier.count; j++) {
      const a = yaw + level * 1.57 + (tau * (j + rand() * 0.23)) / tier.count;
      const scale = 0.8 + 0.23 * rand();
      const joint = offset(branchRoot, a, tier.r * 0.48, 0.24 + rand() * 0.32);
      const tip = offset(
        pos(),
        a,
        tier.r * spread * (0.82 + 0.19 * rand()),
        tier.y * crownHeight + rand() * 0.415,
      );
      bough(kit, branchRoot, joint, 0.17 - 0.023 * level, j);
      bough(kit, joint, tip, 0.117 - 0.012 * level, j + 2);
      const plate = tip.clone().add(pos(0, 0.026, 0));
      kit.add(
        "brick",
        sakura ? 0x95584c : 0x426735,
        plate,
        0.465,
        0.118,
        0.376,
        new T.Quaternion().setFromAxisAngle(pos(0, 1, 0), a),
      );
      for (let k = 0; k < 4; k++) {
        const angle = a + k * 1.58 + (rand() - 0.5) * 0.6;
        const socket = offset(plate, angle, 0.156, 0.073 + k * 0.042);
        kit.rod(plate, socket, 0.082, sakura ? 0x793b26 : 0x386e37);
        fan(kit, socket, angle, scale * (0.72 + rand() * 0.34), sakura, rand);
      }
      if (level === 0) {
        const sprout = offset(joint, a + 0.86, 0.33, 0.56);
        bough(kit, joint, sprout, 0.089, 2);
        fan(kit, sprout, a + 0.65, 0.73, sakura, rand);
      }
    }
  }
  kit.finish(root);
}

// Miniature versions of the same interlocking branches on slatted display stands.
export function bonsai(shop: T.Group, sakura: boolean) {
  const stand = group(shop, -0.736, 0, 2.27);
  stand.name = sakura ? "cherry-bonsai" : "pine-bonsai";
  const kit = new Kit();
  const wood = 0x853e21,
    tray = 0x394447;
  for (const s of [-1, 1]) {
    kit.add("brick", wood, pos(s * 0.677, 0.152, 0), 0.153, 0.304, 0.688);
    kit.add("brick", 0x552d1e, pos(s * 0.677, 0.061, 0), 0.24, 0.116, 0.738);
    kit.add("brick", tray, pos(s * 0.486, 0.401, 0), 0.21, 0.158, 0.472);
  }
  for (let i = -5; i <= 5; i++) {
    kit.add(
      "brick",
      i % 2 ? 0xa75931 : 0xb9693c,
      pos(i * 0.177, 0.305, 0),
      0.167,
      0.107,
      0.765,
    );
  }
  kit.add("brick", 0x242d30, pos(0, 0.49, 0), 1.4, 0.16, 0.6);
  kit.add("brick", tray, pos(0, 0.604, 0), 1.52, 0.115, 0.68);
  kit.add("brick", 0x4f3327, pos(0, 0.663, 0), 1.354, 0.036, 0.576);
  for (let n = 0; n < 24; n++) {
    const a = n * 2.39996;
    kit.add(
      "joint",
      [0xc98347, 0x977049, 0x623523, 0x739043][n % 4],
      pos(Math.cos(a) * (0.36 + n * 0.011), 0.692, 0.202 * Math.sin(a)),
      0.057,
      0.047,
      0.068,
    );
  }
  kit.finish(stand);
  const tree = group(stand, 0, 0.7, 0);
  tree.scale.set(0.269, 0.249, 0.151);
  assembleTree(tree, sakura, sakura ? 651 : 938, () => 0);
}
