import * as T from "three";
import { choices, makeFood, releaseFood } from "../food/menu";

// Render thumbnails once, on demand. Keep the paused game canvas intact.
export function foodPreviews(
  renderer: T.WebGLRenderer,
  canvases: HTMLCanvasElement[],
) {
  modelPreviews(
    renderer,
    canvases,
    choices.map((kind) => () => makeFood(kind).food),
    false,
  );
}
export function modelPreviews(
  renderer: T.WebGLRenderer,
  canvases: HTMLCanvasElement[],
  models: (() => T.Group)[],
  fit = true,
) {
  const size = 176;
  const scene = new T.Scene();
  const light = new T.DirectionalLight(0xfff1de, 2.55);
  light.position.set(-3, 5, 4);
  scene.add(light, new T.HemisphereLight(0xfffbf3, 0xffe4ce, 1.88));
  const camera = new T.OrthographicCamera(-0.47, 0.47, 0.47, -0.47, 0.1, 10);
  camera.position.set(0, 0, 3);
  const target = new T.WebGLRenderTarget(size, size, {
    samples: 4,
    colorSpace: T.SRGBColorSpace,
  });
  const pixels = new Uint8Array(size * size * 4);
  const previous = renderer.getRenderTarget();
  const clear = renderer.getClearColor(new T.Color());
  const alpha = renderer.getClearAlpha();
  try {
    renderer.setClearColor(0, 0);
    models.forEach((build, i) => {
      const food = build();
      food.rotation.x = 0.22;
      if (!fit) food.rotation.y = -0.22;
      const box = new T.Box3().setFromObject(food, true);
      if (fit) {
        const size = box.getSize(new T.Vector3());
        const scale = 0.84 / Math.max(size.x, size.y);
        food.scale.multiplyScalar(scale);
        box.min.multiplyScalar(scale);
        box.max.multiplyScalar(scale);
      }
      food.position.sub(box.getCenter(new T.Vector3()));
      scene.add(food);
      renderer.setRenderTarget(target);
      renderer.render(scene, camera);
      renderer.readRenderTargetPixels(target, 0, 0, size, size, pixels);
      releaseFood(food);
      const canvas = canvases[i];
      canvas.width = canvas.height = size;
      const ctx = canvas.getContext("2d")!;
      const image = ctx.createImageData(size, size);
      const stride = size * 4;
      for (let y = 0; y < size; y++)
        image.data.set(
          pixels.subarray(y * stride, (y + 1) * stride),
          (size - y - 1) * stride,
        );
      ctx.putImageData(image, 0, 0);
    });
  } finally {
    renderer.setRenderTarget(previous);
    renderer.setClearColor(clear, alpha);
    target.dispose();
  }
}
