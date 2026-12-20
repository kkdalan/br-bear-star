import * as T from "three";
import { ball, group, line } from "../core/shapes";
import { coat, muzzleCream } from "./coat";
import { beadEye, roundedHead, type CharacterSpec } from "./friends";
import { foot } from "./feet";
import { groom } from "./groom";
import { defaultPuppyShirt } from "./outfits";
import { isJacket } from "../items/tailoring";
import { polish } from "./textiles";

const chestnut = 0xb27a45;
const earBrown = 0x9c6335;

// A folded ear hung by its top seam, with a lighter lining inside the fold.
function floppyEar(head: T.Group, side: number) {
  const hinge = group(head, 0.53 * side, 0.433, 0.038);
  const outer = ball(
    hinge,
    coat(earBrown, "teddy"),
    0,
    0,
    0,
    0.182,
    0.494,
    0.342,
  );
  const g = (outer.geometry = outer.geometry.clone()),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    const t = (1 - y) * 0.5;
    const arc = 0.08 + 0.31 * Math.sin(2.29 * t) + 0.012 * z;
    p.setXYZ(
      i,
      x * (0.82 + 0.34 * t) + (side * arc) / 0.182,
      y - 0.935,
      z * (0.83 + 0.27 * t) + 0.14 * t,
    );
  }
  g.computeVertexNormals();
  groom(outer, 6700, 0.137, true);
  // Cream suede rolls out along the forward edge.
  const lining = ball(
    hinge,
    coat(0xe0ac64),
    side * 0.219,
    -0.483,
    0.265,
    0.087,
    0.412,
    0.105,
  );
  lining.rotation.z = side * 0.315;
  lining.rotation.x = -0.1;
  groom(lining, 1300, 0.045, false);
  hinge.rotation.y = -side * 0.18;
  return hinge;
}
export const puppy: CharacterSpec = {
  id: "dog",
  name: "小狗",
  ratings: {
    attack: 65,
    defense: 70,
    speed: 65,
    intelligence: 90,
    luck: 60,
    immunity: 70,
  },
  displayName: "Br. Dog",
  outfit: "檸檬黃上衣",
  spawn: [2.1, 0],
  scale: 0.98,
  portrait: `<path class="portrait-shirt" fill="#ffda36" d="M7 39Q7 27 20 27Q33 27 33 39Z"/>
  <path fill="#8f542d" d="M12 8C3 4-3 26 4 29Q9 32 11 22ZM28 8C37 4 43 26 36 29Q31 32 29 22Z"/>
  <path fill="#e8b567" d="M10 12Q0 35 8 28ZM30 12Q40 35 32 28Z"/>
  <ellipse cx="20" cy="19.6" rx="14.35" ry="14.75" fill="#b77941"/>
  <ellipse cx="20" cy="25" rx="7.9" ry="7.4" fill="#fff5ee"/>
  <g fill="#261d1e"><circle cx="14" cy="19" r="1.85"/><circle cx="26" cy="19" r="1.85"/><ellipse cx="20" cy="22.5" rx="2.8" ry="1.85"/></g>
  <path stroke="#492e21" d="M20 24v6"/><g fill="white"><circle cx="13.5" cy="18.3" r=".55"/><circle cx="25.5" cy="18.3" r=".55"/></g>`,
  snack: { favorite: "chicken", mouth: [-0.477, 0.856] },
  headHeight: 1.84,
  torsoWidth: 1.1,
  sitOffset: 0.3,
  look: -0.096,
  earAngle: 0.032,
  curly: true,
  blinkThreshold: 0.19,
  torsoFur: () => coat(chestnut, "belly"),
  fur: () => coat(chestnut, "teddy"),
  face(head) {
    const skull = roundedHead(
      head,
      coat(chestnut, "puppy"),
      0.827,
      0.763,
      0.733,
      0.058,
      0.087,
    );
    groom(skull, 40300, 0.096, true, "puppy");
    const muzzle = ball(
      head,
      coat(muzzleCream),
      0,
      -0.25,
      0.657,
      0.423,
      0.362,
      0.244,
    );
    const mesh = (muzzle.geometry = muzzle.geometry.clone()),
      p = mesh.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        y = p.getY(i),
        z = p.getZ(i);
      const indent = Math.exp(-x * x * 175) * Math.max(0, -y);
      p.setXYZ(i, x * (1 - 0.1 * y), y + 0.09 * indent, z - 0.035 * indent);
    }
    mesh.computeVertexNormals();
    groom(muzzle, 8600, 0.048, false);
    const nose = ball(
      head,
      polish(0x19151a),
      0,
      -0.092,
      0.89,
      0.129,
      0.083,
      0.067,
    );
    const noseGeo = (nose.geometry = nose.geometry.clone()),
      v = noseGeo.attributes.position;
    for (let i = 0; i < v.count; i++)
      v.setX(i, v.getX(i) * (1 + 0.26 * v.getY(i)));
    noseGeo.computeVertexNormals();
    line(
      head,
      0x492b21,
      0.01,
      [0, -0.147, 0.895],
      [0, -0.248, 0.914],
      [0, -0.37, 0.896],
      [0, -0.47, 0.856],
      [0, -0.516, 0.818],
    );
  },
  eye: (head, s) => beadEye(head, s, 0.337, 0.029, 0.681, 1.058),
  ear: floppyEar,
  tail(body, fur) {
    const tail = group(body, 0, 0.463, -0.405);
    const tuft = ball(tail, fur, 0, 0.099, -0.21, 0.144, 0.162, 0.252);
    tuft.rotation.x = 0.53;
    groom(tuft, 2300, 0.157, true);
    return tail;
  },
  toeThread: 0x6e3d27,
  foot(leg) {
    ball(leg, coat(0x94623d), 0, -0.539, 0.104, 0.153, 0.041, 0.164);
  },
  dress(body, fur) {
    const sleeve = defaultPuppyShirt(body);
    return (arm) => {
      sleeve(arm);
      const paw = group(arm, 0, -0.416, 0.032);
      groom(ball(paw, fur, 0, 0, 0, 0.183, 0.229, 0.188), 3200, 0.126, true);
      return paw;
    };
  },
  animate(
    { ears, tail, head, torso, legs, wardrobe },
    { time, phase, stride, pet, air, wave, step, pressure },
  ) {
    // Swing the hem forward around the shoulders to clear the raised paw.
    const shirt =
      !wardrobe.current.body ||
      wardrobe.current.body.startsWith("pup") ||
      isJacket(wardrobe.current.body);
    const lift = Math.max(legs[0].position.y, legs[1].position.y) - foot.hip;
    const tilt = shirt ? 0.175 * stride + 0.065 * Math.abs(step) : 0;
    torso.rotation.x = -tilt;
    torso.position.z = Math.sin(tilt);
    torso.position.y =
      1 -
      Math.cos(tilt) +
      (shirt ? 0.28 * Math.max(0, lift) * Math.min(1, stride) : 0);
    const flop =
      Math.sin(phase * 2 - 0.9) * stride * 0.061 + pressure * 0.63 + air * 0.19;
    ears.forEach((ear, i) => {
      const side = i * 2 - 1;
      ear.rotation.z =
        side * (0.04 + flop + 0.047 * pet + 0.025 * Math.cos(time * 2.6 + i)) +
        0.037 * step;
      ear.rotation.x +=
        0.093 * stride * Math.cos(phase - 0.55) + 0.035 * Math.sin(time * 2.7);
    });
    head.rotation.z += 0.079 * Math.sin(time * 1.25) * Math.max(0, 1 - stride);
    tail.rotation.y =
      (0.44 + 0.23 * Math.cos(time * 1.3) + 0.3 * pet + 0.22 * wave) *
      Math.sin(time * 6 + phase);
    tail.rotation.x = 0.122 * step + 0.24 * pet;
  },
};
