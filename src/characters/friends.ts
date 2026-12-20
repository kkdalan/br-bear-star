import { worldScale } from "../config/settings";
import { groom } from "./groom";
import { wardrobe } from "../items/wardrobe";
import type { BagItem } from "../items/types";
import type { Abilities } from "./abilities";
import * as T from "three";
import { ball, group, line, type Paint } from "../core/shapes";
import type { SnackSpec } from "../food/menu";
import { foot, plushFoot } from "./feet";
import { polish } from "./textiles";

export interface Motion {
  time: number;
  phase: number;
  stride: number;
  step: number;
  pet: number;
  air: number;
  wave: number;
  pressure: number;
}

export interface CharacterSpec {
  // This ID is the save key and must never depend on the order in the roster.
  id: string;
  name: string;
  displayName: string;
  outfit: string;
  personalItems?: readonly BagItem[];
  abilities?: Partial<Abilities>;
  // Profile scores (0–100). Immunity is the chance to resist poison.
  ratings: {
    attack: number;
    defense: number;
    speed: number;
    intelligence: number;
    luck: number;
    immunity: number;
  };
  portrait: string;
  spawn: readonly [number, number];
  scale: number;
  headHeight: number;
  torsoWidth?: number; // Lateral scale of the shirt, including its trim.
  snack: SnackSpec;
  look: number;
  earAngle: number;
  sitOffset?: number;
  blinkThreshold?: number;
  curly: boolean;
  fur: () => Paint;
  torsoFur?: () => Paint;
  // Return the resting mouth if the face needs it hidden during a bite.
  face: (head: T.Group, fur: Paint) => T.Group | void;
  ear: (head: T.Group, side: number, fur: Paint) => T.Group;
  eye: (head: T.Group, side: number) => { eye: T.Group; lid: T.Group };
  tail: (body: T.Group, fur: Paint) => T.Group;
  dress: (body: T.Group, fur: Paint) => (arm: T.Group) => T.Group;
  toeThread: number;
  foot: (leg: T.Group) => void;
  animate?: (model: Friend, motion: Motion) => void;
}

export function roundedHead(
  head: T.Group,
  material: Paint,
  width: number,
  height: number,
  depth: number,
  taper: number,
  chin: number,
) {
  const skull = ball(head, material, 0, 0, 0, width, height, depth);
  skull.name = "plush-skull";
  const geo = (skull.geometry = skull.geometry.clone()),
    v = geo.attributes.position;
  for (let i = 0; i < v.count; i++) {
    const y = v.getY(i),
      k = 1 - taper * y;
    // Broader, flatter lower cheeks meet the chin just beneath the muzzle.
    const lower = Math.max(0, -y);
    const jaw = y * (1.055 - 0.055 * y * y) + lower ** 4 * chin;
    v.setXYZ(i, v.getX(i) * k, jaw, v.getZ(i) * k);
  }
  geo.computeVertexNormals();

  return skull;
}
export const glint = new T.MeshBasicMaterial({ color: 0xfffdfa });
const dark = polish(0x170e13);
export function eyelid(head: T.Group, eye: T.Group, width: number, z: number) {
  const lid = group(head);
  lid.position.copy(eye.position);
  lid.rotation.copy(eye.rotation);
  line(
    lid,
    0x331f20,
    0.019,
    [-width, -0.018, z * 0.68],
    [0, 0.032, z],
    [width, -0.018, z * 0.68],
  );
  return lid;
}
export function beadEye(
  head: T.Group,
  side: number,
  x: number,
  y: number,
  z: number,
  size = 1,
) {
  const eye = group(head, x * side, y, z);
  eye.rotation.y = side * 0.31;
  ball(eye, dark, 0, 0, 0, 0.072 * size, 0.074 * size, 0.061 * size);
  ball(eye, glint, -0.023 * size, 0.026 * size, 0.054 * size, 0.009 * size);
  const lid = eyelid(head, eye, 0.095 * size, 0.054 * size);
  return { eye, lid };
}

export function createFriend(scene: T.Scene, spec: CharacterSpec) {
  const root = group(scene, spec.spawn[0], 0, spec.spawn[1]);
  root.name = spec.id;
  root.scale.setScalar(spec.scale * worldScale);
  const body = group(root),
    head = group(body, 0, spec.headHeight, 0.02);
  const fur = spec.fur();
  // Widen the silhouette without pushing the chest forward. Sleeves pivot
  // at the adjusted shoulders, but keep their original length and shape.
  const torso = group(body);
  torso.scale.x = spec.torsoWidth ?? 1;
  const makeSleeve = spec.dress(torso, fur);
  const shoulder = 0.456 * torso.scale.x;
  const tail = spec.tail(body, fur);
  const restingMouth = spec.face(head, fur);
  const legs: T.Group[] = [],
    arms: T.Group[] = [],
    paws: T.Group[] = [],
    ears: T.Group[] = [],
    eyes: T.Group[] = [],
    lids: T.Group[] = [];
  for (const side of [-1, 1]) {
    const leg = group(body, side * foot.halfStance, foot.hip, 0);
    legs.push(leg);
    plushFoot(leg, fur, spec.curly, spec.toeThread);
    spec.foot(leg);
    const arm = group(body, side * shoulder, 1.03, 0);
    arms.push(arm);
    paws.push(makeSleeve(arm));
    ears.push(spec.ear(head, side, fur));
    const { eye, lid } = spec.eye(head, side);
    eyes.push(eye);
    lids.push(lid);
  }
  // The default shirts replace the torso. Keep a fur layer under them
  // that can be revealed without changing the paws or the animated rig.
  const plush = ball(
    torso,
    spec.torsoFur?.() ?? fur,
    0,
    0.774,
    0,
    0.528,
    0.548,
    0.448,
  );
  plush.name = "natural-coat";
  plush.visible = false;
  groom(plush, 12800, 0.061, spec.curly);
  for (const arm of arms) {
    const upper = ball(arm, fur, 0, -0.162, 0, 0.176, 0.289, 0.18);
    upper.name = "natural-coat";
    upper.visible = false;
    groom(
      upper,
      spec.curly ? 2300 : 3400,
      spec.curly ? 0.058 : 0.12,
      spec.curly,
    );
  }
  const pile: T.Object3D[] = [];
  root.traverse((o) => {
    if (o.name === "plush-pile") pile.push(o);
  });
  return {
    spec,
    torso,
    // The rig faces +Z. Its right shoulder is the negative-X joint.
    wardrobe: wardrobe(
      torso,
      arms,
      paws,
      head,
      legs,
      spec.id === "dog" ? 0 : 1,
    ),
    restingMouth,
    root,
    body,
    head,
    legs,
    arms,
    ears,
    eyes,
    lids,
    paws,
    tail,
    pile,
  };
}
export type Friend = ReturnType<typeof createFriend>;
