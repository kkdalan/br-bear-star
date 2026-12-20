import { CircleGeometry, Group, UnsignedByteType, Vector3 } from "three";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// Only the player's cameras see the mirrors. Water and reflected cameras
// stay on layer zero, so a reflection can never start another capture.
export const mirrorLayer = 2;
export function lookingGlass(mount: Group, radius: number, pairOffset = 0) {
  const disc = new CircleGeometry(radius, 64);
  // Coplanar salon mirrors can use a single camera and reflection texture.
  const shape = pairOffset
    ? mergeGeometries([
        disc.clone().translate(-pairOffset, 0, 0),
        disc.translate(pairOffset, 0, 0),
      ])
    : disc;
  const glass = new Reflector(shape, {
    color: 0xb9bbbe,
    textureWidth: 1024,
    textureHeight: 768,
    clipBias: 0.0001,
    multisample: 0,
  });
  glass.name = "looking-glass";
  glass.layers.set(mirrorLayer);
  const capture = glass.onBeforeRender;
  const point = new Vector3();
  let last = -Infinity;
  glass.onBeforeRender = function (...args) {
    const [renderer, , camera] = args;
    const now = performance.now();
    if (
      point
        .setFromMatrixPosition(this.matrixWorld)
        .distanceToSquared(camera.position) >
        24 ** 2 &&
      now - last < 300
    )
      return;
    if (!renderer.extensions.has("EXT_color_buffer_float"))
      glass.getRenderTarget().texture.type = UnsignedByteType;
    capture.apply(this, args);
    last = now;
  };
  mount.add(glass);
}
