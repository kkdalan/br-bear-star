import * as T from "three";
import { preference } from "../config/preferences";
import { focus, seconds } from "./weather";

export function shoreMirror(level: number, water: T.Mesh) {
  const target = new T.WebGLRenderTarget(544, 304, {
    minFilter: T.LinearFilter,
  });
  const mirror = new T.PerspectiveCamera();
  const projected = { value: new T.Matrix4() },
    ready = { value: 0 };
  const heading = new T.Vector3(),
    plane = new T.Plane(new T.Vector3(0, 1, 0), -level);
  const clip = new T.Vector4(),
    q = new T.Vector4(),
    worldPlane = new T.Plane();
  const previous = new T.Vector3(Infinity, Infinity, Infinity);
  let last = -1;
  const skipped: T.Object3D[] = [];
  // Keep the plane projection used by the last capture. Foam and the normal
  // field still animate every frame when the reflection is updated at 12 Hz.
  function capture(
    renderer: T.WebGLRenderer,
    scene: T.Scene,
    eye: T.PerspectiveCamera,
  ) {
    if (!preference("quality") || eye.position.y <= level) {
      ready.value = 0;
      return;
    }
    if (
      ready.value &&
      seconds.value - last < 0.086 &&
      previous.distanceToSquared(eye.position) < 3
    )
      return;
    last = seconds.value;
    previous.copy(eye.position);
    eye.getWorldDirection(heading);
    mirror.position.copy(eye.position);
    mirror.position.y = 2 * level - eye.position.y;
    heading.y *= -1;
    mirror.up.set(0, 1, 0).applyQuaternion(eye.quaternion);
    mirror.up.y *= -1;
    mirror.lookAt(heading.add(mirror.position));
    mirror.near = eye.near;
    mirror.far = Math.min(eye.far, 138);
    mirror.fov = eye.fov;
    mirror.zoom = eye.zoom;
    mirror.aspect = eye.aspect;
    mirror.updateProjectionMatrix();
    mirror.updateMatrixWorld();
    const projection = mirror.projectionMatrix;
    projected.value.multiplyMatrices(projection, mirror.matrixWorldInverse);
    // Oblique near plane prevents the seabed from reflecting in front of the beach.
    worldPlane.copy(plane).applyMatrix4(mirror.matrixWorldInverse);
    clip.set(...worldPlane.normal.toArray(), worldPlane.constant);
    q.set(Math.sign(clip.x), Math.sign(clip.y), 1, 1).applyMatrix4(
      mirror.projectionMatrixInverse,
    );
    clip.multiplyScalar(2 / clip.dot(q));
    const m = projection.elements;
    m[2] = clip.x;
    m[6] = clip.y;
    m[10] = clip.z + 1;
    m[14] = clip.w;
    const old = renderer.getRenderTarget(),
      shadows = renderer.shadowMap.autoUpdate;
    water.visible = false;
    for (const obj of scene.children) {
      if (!obj.visible) continue;
      if (
        obj.name === "meadow-grass" ||
        obj.name.startsWith("botany-") ||
        (obj.userData.occluder &&
          obj.position.distanceToSquared(focus.value) > 88 * 88)
      ) {
        obj.visible = false;
        skipped.push(obj);
      }
    }
    try {
      renderer.shadowMap.autoUpdate = false;
      renderer.setRenderTarget(target);
      renderer.render(scene, mirror);
      ready.value = 1;
    } finally {
      renderer.setRenderTarget(old);
      renderer.shadowMap.autoUpdate = shadows;
      water.visible = true;
      for (const obj of skipped) obj.visible = true;
      skipped.length = 0;
    }
  }
  return {
    capture,
    uniforms: {
      shoreImage: { value: target.texture },
      projected,
      mirrorReady: ready,
    },
  };
}
