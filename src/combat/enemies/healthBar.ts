import * as T from "three";
import type { Enemy } from "./types";

const head = new T.Vector3();
const feet = new T.Vector3();

// Use the final camera for this frame, including first-person aiming.
export function positionHealthBars(
  pack: readonly Enemy[],
  camera: T.PerspectiveCamera,
) {
  camera.updateMatrixWorld();
  const projection = camera.projectionMatrix.elements;
  const pixels = (innerHeight * projection[5]) / 2;
  // Leave room for the quest banner and clock, plus half the bar height.
  const top =
    (innerHeight / 2 - Math.min(innerHeight * 0.24, innerHeight * 0.04 + 68)) /
    pixels;
  for (const { root, healthBar, hp } of pack) {
    if (!healthBar || !root.visible) continue;
    const { group, enabled, height, width } = healthBar;
    group.visible = false;
    if (!enabled || hp <= 0) continue;

    feet.copy(root.position).applyMatrix4(camera.matrixWorldInverse);
    head.copy(root.position);
    head.y += height;
    head.applyMatrix4(camera.matrixWorldInverse);
    // Intersect the enemy's vertical axis with the safe top edge. This also
    // handles looking down at a tall enemy whose head passes behind the camera.
    const above = head.y + top * head.z;
    if (above > 0) {
      const base = feet.y + top * feet.z;
      if (base > 0) {
        if (feet.y * projection[5] > -feet.z) continue;
        head.copy(feet);
        head.y = -top * head.z;
      } else head.lerp(feet, above / (above - base));
    }
    const depth = -head.z;
    if (
      depth <= camera.near ||
      depth >= camera.far ||
      Math.abs(head.x * projection[0]) > depth ||
      head.y * projection[5] < -depth
    )
      continue;

    const size = Math.min(innerWidth * 0.35, 150, (width * pixels) / depth);
    const side = (innerWidth - size) / 2 - 10;
    head.x = T.MathUtils.clamp(
      head.x,
      (-side * depth) / pixels,
      (side * depth) / pixels,
    );
    head.y = Math.max(head.y, ((18 - innerHeight / 2) * depth) / pixels);
    // Pull forward along the same sight line so a lowered bar clears the face.
    const front = Math.max(camera.near * 2, depth - 1.4);
    group.position
      .copy(head)
      .multiplyScalar(front / depth)
      .applyMatrix4(camera.matrixWorld);
    root.worldToLocal(group.position);
    group.quaternion.copy(root.quaternion).invert().multiply(camera.quaternion);
    group.scale.setScalar((size * front) / (pixels * width));
    group.visible = true;
  }
}
