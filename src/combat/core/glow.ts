import * as T from "three";
let halo: T.CanvasTexture | undefined;
export function glow() {
  if (!halo) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 128;
    const c = canvas.getContext("2d")!;
    const grad = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    for (const [t, a] of [
      [0, 1],
      [0.19, 0.82],
      [0.38, 0.37],
      [0.67, 0.09],
      [1, 0],
    ])
      grad.addColorStop(t, "rgba(255,255,255," + a + ")");
    c.fillStyle = grad;
    c.fillRect(0, 0, 128, 128);
    halo = new T.CanvasTexture(canvas);
  }
  return new T.Sprite(
    new T.SpriteMaterial({
      map: halo,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
  );
}
