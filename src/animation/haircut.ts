import * as T from "three";
import { ball, group, shape } from "../core/shapes";
import { audio } from "../audio/gameAudio";
import { indoorView } from "../camera/shops";
import type { Friend } from "../characters/friends";
import type { SalonChair } from "../world/buildings/furniture";

const { clamp, smoothstep } = T.MathUtils;
const strokes = 20,
  lead = 0.38,
  cuttingTime = 6.44;
export const cutDuration = 2 * lead + cuttingTime;
export const cutProgress = (t: number) => clamp((t - lead) / cuttingTime, 0, 1);

// One continuous revolution. Keep the sides below the ear seams, cross
// the forehead above the eyes, then comb from the nape over the crown.
const contour = new T.CatmullRomCurve3(
  [
    [0, -0.24],
    [0.06, 0.29],
    [0.11, 0.49],
    [0.17, 0.13],
    [0.22, -0.27],
    [0.27, -0.13],
    [0.32, 0.22],
    [0.36, 0.36],
    [0.415, 0.49],
    [0.5, 0.63],
    [0.58, 0.53],
    [0.63, 0.38],
    [0.68, 0.19],
    [0.73, -0.2],
    [0.78, -0.28],
    [0.84, 0.16],
    [0.89, 0.44],
    [0.955, 0.02],
    [1, 0.33],
    [1, 0.97],
    [1, 1.54],
  ].map(([turn, lift]) => new T.Vector3(turn, lift, 0)),
  false,
  "catmullrom",
  0.38,
);

function makeShears(root: T.Group) {
  const tool = group(root);
  tool.name = "salon-shears";
  const steel = new T.MeshStandardMaterial({
    color: 0xe3f6ff,
    metalness: 0.34,
    roughness: 0.2,
    emissive: 0x445462,
  });
  const gold = new T.MeshStandardMaterial({
    color: 0xffbf54,
    metalness: 0.29,
    roughness: 0.27,
    emissive: 0x401708,
  });
  const blade = new T.CylinderGeometry(0.003, 0.026, 0.294, 8);
  const ring = new T.TorusGeometry(0.054, 0.013, 9, 32);
  const halves = [-1, 1].map((side) => {
    const arm = group(tool, 0, 0, 0.007 * side);
    shape(arm, blade, steel, 0, 0.144, 0).scale.z = 0.32;
    const stem = shape(
      arm,
      new T.CylinderGeometry(0.018, 0.012, 0.164, 8),
      gold,
      0.024 * side,
      -0.074,
      0,
    );
    stem.rotation.z = side * 0.32;
    shape(arm, ring, gold, 0.052 * side, -0.2, 0).scale.y = 1.21;
    return arm;
  });
  ball(tool, gold, 0, 0, 0, 0.034, 0.034, 0.026);
  return { tool, halves };
}

export function makeHaircut() {
  const root = new T.Group();
  root.name = "salon-trim";
  const { tool, halves } = makeShears(root);
  const hinge = new T.Vector3(),
    along = new T.Vector3(),
    outward = new T.Vector3();
  const rotation = new T.Matrix4(),
    grip = new T.Vector3(),
    centre = new T.Vector3();
  const ray = new T.Raycaster();
  const targets: T.Mesh[] = [];
  const sample = new T.Vector3();
  const lint = new T.MeshStandardMaterial({ roughness: 1 });
  const tuft = new T.IcosahedronGeometry(1);
  const clippings = Array.from({ length: 18 }, () => {
    const flake = shape(root, tuft, lint, 0, 0, 0);
    flake.castShadow = false;
    return {
      flake,
      start: new T.Vector3(),
      velocity: new T.Vector3(),
      birth: -2,
    };
  });
  let completed = 0;
  function start(f: Friend) {
    completed = 0;
    targets.length = 0;
    targets.push(f.head.getObjectByName("plush-skull") as T.Mesh);
    // The puppy's hanging ears cover the fur on the sides.
    if (f.spec.id === "dog")
      for (const ear of f.ears) targets.push(ear.children[0] as T.Mesh);
    lint.color.setHex(
      f.spec.id === "cat"
        ? 0xb098a1
        : f.spec.id === "dog"
          ? 0xbb7846
          : 0xcf8d53,
    );
    for (const c of clippings) c.birth = -2;
  }
  function frame(
    f: Friend,
    chair: SalonChair,
    t: number,
    length: number,
    cam: T.PerspectiveCamera,
  ) {
    const u = cutProgress(t);
    const cycle = u * strokes;
    const phase = cycle % 1;
    const count = Math.min(strokes, Math.floor(cycle + 0.37));
    const opening =
      1 - smoothstep(phase, 0.33, 0.66) + smoothstep(phase, 0.77, 1);
    const { x: turn, y: lift } = contour.getPoint(u, sample);
    const angle = clamp(turn, 0, 1) * Math.PI * 2;
    f.body.rotation.y = chair.rotation.y = angle;
    // Lower the hydraulic seat for tall customers and the crown pass.
    const drop =
      (f.wardrobe.current.grown ? 0.19 : 0) + 0.22 * smoothstep(u, 0.88, 1);
    chair.position.y = -drop;
    f.body.position.y -= drop / f.root.scale.y;
    f.wardrobe.pose(false, 0);
    f.head.rotation.y *= 0.18;
    const bow = smoothstep(u, 0.84, 0.99);
    f.head.rotation.x += bow * 0.32;
    f.head.position.y -= 0.11 * bow;
    const head = f.head;
    head.updateWorldMatrix(true, true);
    head.getWorldPosition(centre);
    const yaw = Math.PI - angle;
    // Finish on the near side of the crown as the customer bows.
    const reachableLift = Math.min(lift, 0.82 - 0.32 * bow);
    outward
      .setFromSphericalCoords(1, Math.PI / 2 - reachableLift, yaw)
      .transformDirection(head.matrixWorld);
    ray.ray.origin.copy(centre).addScaledVector(outward, 2);
    ray.ray.direction.copy(outward).negate();
    // Intersect the deformed base, never the hundreds of thousands of tuft triangles.
    const hit = ray.intersectObjects(targets, false)[0];
    const contact = hit.point;
    const standoff =
      (f.spec.curly ? 0.013 : 0.006) +
      length * (0.079 - 0.038 * Math.sin(lift));
    const away =
      1 -
      smoothstep(t, 0, lead) +
      smoothstep(t, lead + cuttingTime, cutDuration);
    contact.addScaledVector(outward, standoff + 0.19 * away * (1 - u));
    // Draw the scissors back toward the stylist instead of lifting overhead.
    contact.addScaledVector(
      hinge.set(0, 0, -1).transformDirection(chair.parent!.matrixWorld),
      0.22 * away * u,
    );
    // Seat-local -Z points at the stylist. Tilt the handles clear of the face
    // and place the cutting edge, not the pivot, against the coat.
    hinge.set(1, 0, 0).transformDirection(chair.parent!.matrixWorld);
    along.crossVectors(hinge, outward).normalize();
    along.applyAxisAngle(outward, 0.19 + 0.14 * Math.sin(5 * Math.PI * u));
    along.applyAxisAngle(hinge, 0.32 - 0.22 * smoothstep(lift, 0.86, 1.48));
    hinge.crossVectors(along, outward).normalize();
    outward.crossVectors(hinge, along);
    tool.quaternion.setFromRotationMatrix(
      rotation.makeBasis(hinge, along, outward),
    );
    tool.position.copy(contact).addScaledVector(along, -0.129);
    for (const [i, arm] of halves.entries())
      arm.rotation.z = (i ? 1 : -1) * (0.006 + 0.32 * opening);
    chair.scissors = tool;
    chair.grip = tool.localToWorld(grip.set(0, -0.19, -0.041));
    if (count > completed) {
      audio.snip();
      completed = count;
      for (let i = 0; i < 6; i++) {
        const c = clippings[(count % 3) * 6 + i];
        c.birth = t;
        c.start.copy(contact);
        c.velocity
          .copy(outward)
          .multiplyScalar(0.24 + Math.random() * 0.4)
          .addScaledVector(hinge, (Math.random() - 0.5) * 0.84);
        c.velocity.y += Math.random() * 0.43;
      }
    }
    for (const { flake, start, velocity, birth } of clippings) {
      const age = t - birth;
      flake.visible = age < 0.79;
      if (!flake.visible) continue;
      flake.position.copy(start).addScaledVector(velocity, age);
      flake.position.y -= age * age * 2.45;
      flake.rotation.set(age * 11, age * 8, velocity.x * 12 + age * 4);
      flake.scale
        .set(0.013, 0.036, 0.01)
        .multiplyScalar(1 - smoothstep(age, 0.46, 0.79));
    }
    const eye = chair.parent!.localToWorld(
      cam.position.set(
        chair.position.x + 2.15,
        centre.y + 1.31,
        chair.position.z - 2.88,
      ),
    );
    indoorView(
      cam,
      centre.x,
      centre.y + 0.015,
      centre.z + (eye.z - centre.z) * 0.15,
      1.185,
    );
  }
  return { root, start, frame };
}
