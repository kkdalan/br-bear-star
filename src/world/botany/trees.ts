import * as T from "three";
import { group } from "../../core/shapes";
import { cherry, heightAt, trees } from "../layout";
import { Kit, pos } from "./pieces";

import { growTree } from "./canopy";
export function plantTrees(scene: T.Scene) {
  for (const [x, z] of trees) {
    const sakura = cherry(x, z);
    const root = group(scene, x, heightAt(x, z), z);
    root.name = sakura ? "flowering-cherry" : "jade-pine";
    root.userData.occluder = {
      radius: 2.93,
      base: 2.4,
      trunk: 0.82,
      top: 8.1,
    };
    assembleTree(root, sakura, Math.abs(23 + x * 1993 + z * 883));
  }
}

function assembleTree(root: T.Group, sakura: boolean, seed: number) {
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  growTree(root, sakura ? "cherry" : "broadleaf", 0.94 + rand() * 0.1, rand);
}

// A miniature tree on a slatted display stand.
export function bonsai(shop: T.Group, sakura: boolean) {
  // The cherry display sits beside the boutique's three window panes.
  const stand = group(shop, sakura ? -2.39 : -0.736, 0, 2.27);
  if (sakura) stand.scale.set(0.62, 0.76, 0.81);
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
  assembleTree(tree, sakura, sakura ? 651 : 938);
}
