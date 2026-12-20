import { watch } from "../items/accessories/watch";
import { ball, group, line } from "../core/shapes";
import { coat, muzzleCream } from "./coat";
import { groom } from "./groom";
import { hoodie, sleeve } from "./outfits";
import { polish } from "./textiles";
import { beadEye, roundedHead, type CharacterSpec } from "./friends";
const caramel = 0xc48650;
const muzzle = { y: -0.235, width: 0.518, height: 0.34 };

export const bear: CharacterSpec = {
  id: "bear",
  personalItems: [watch],
  name: "小熊",
  ratings: {
    attack: 90,
    defense: 85,
    speed: 60,
    intelligence: 55,
    luck: 60,
    immunity: 80,
  },
  displayName: "Br. Bear",
  outfit: "天空藍帽 T",
  portrait: `<g fill="#bd7d43"><circle cx="7.8" cy="10" r="6.6"/><circle cx="32.2" cy="10" r="6.6"/></g>
  <g fill="#854727"><circle cx="8" cy="10" r="4"/><circle cx="32" cy="10" r="4"/></g>
  <ellipse cx="20" cy="21" rx="17.6" ry="15.7" fill="#c98a51"/>
  <ellipse cx="20" cy="26" rx="9.6" ry="6.5" fill="#fff5ee"/>
  <g fill="#311e1b"><circle cx="13" cy="20" r="1.8"/><circle cx="27" cy="20" r="1.8"/><ellipse cx="20" cy="23.5" rx="2.7" ry="1.9"/></g>
  <path stroke="#42251f" stroke-width=".9" d="M20 24v5"/>`,
  spawn: [-2.06, 0],
  scale: 1,
  snack: { favorite: "curry", mouth: [-0.33, 0.895] },
  headHeight: 1.856,
  torsoWidth: 1.12,
  sitOffset: 0.3,
  look: 0.072,
  earAngle: 0.05,
  curly: true,
  torsoFur: () => coat(caramel, "belly"),
  fur: () => coat(caramel, "teddy"),
  face(head) {
    groom(
      roundedHead(
        head,
        coat(caramel, "bearFace"),
        0.927,
        0.79,
        0.77,
        0.071,
        0.158,
      ),
      42500,
      0.071,
      true,
      muzzle,
    );
    groom(
      ball(
        head,
        coat(muzzleCream),
        0,
        muzzle.y,
        0.7,
        muzzle.width,
        muzzle.height,
        0.198,
      ),
      5600,
      0.034,
      false,
    );
    ball(head, polish(0x462421), 0, -0.069, 0.875, 0.127, 0.078, 0.061);
    const yarn = coat(0x553228);
    const stitch = line(
      head,
      yarn,
      0.0058,
      [0, -0.114, 0.887],
      [-0.002, -0.163, 0.895],
      [0.003, -0.213, 0.901],
      [0.002, -0.262, 0.9],
      [-0.004, -0.311, 0.894],
    );
    groom(stitch, 1050, 0.0065, true);
    ball(head, yarn, -0.004, -0.311, 0.894, 0.0058);
  },
  eye: (head, s) => beadEye(head, s, 0.359, 0.078, 0.708),
  ear(head, s, fur) {
    const ear = group(head, s * 0.746, 0.405, -0.042);
    groom(ball(ear, fur, 0, 0.062, 0, 0.293, 0.282, 0.16), 4100, 0.116, true);
    ball(ear, coat(0x8e542e, "teddy"), 0, 0.069, 0.067, 0.195, 0.19, 0.108);

    return ear;
  },
  tail(body, fur) {
    const tail = group(body, 0, 0.552, -0.404);
    ball(tail, fur, 0, 0, -0.092, 0.159);
    return tail;
  },
  dress(body, fur) {
    const { cloth, trim } = hoodie(body, false);
    return (arm) => sleeve(arm, cloth, trim, fur, false);
  },
  toeThread: 0x754329,
  foot(leg) {
    ball(leg, 0x93592f, 0, -0.539, 0.104, 0.161, 0.041, 0.17);
  },
};
