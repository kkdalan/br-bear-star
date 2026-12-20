import * as T from "three";
import type { Friend } from "../characters/friends";

export const breathSeconds = 3.4;
let mark: T.CanvasTexture | undefined;

function lettering() {
  if (mark) return mark;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const c = canvas.getContext("2d")!;
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.font = "bold 102px Arial, sans-serif";
  c.lineJoin = "round";
  c.lineWidth = 16;
  c.strokeStyle = "#321d52";
  c.strokeText("Z", 64, 69);
  c.fillStyle = "#ffea00";
  c.fillText("Z", 64, 69);
  mark = new T.CanvasTexture(canvas);
  mark.colorSpace = T.SRGBColorSpace;
  return mark;
}

// A single set of reusable letters follows the head in local coordinates.
export function sleepSigns(f: Friend) {
  const letters = Array.from({ length: 3 }, () => {
    const sprite = new T.Sprite(
      new T.SpriteMaterial({
        map: lettering(),
        transparent: true,
        depthWrite: false,
        toneMapped: false,
        fog: false,
      }),
    );
    sprite.name = "sleep-z";
    f.root.add(sprite);
    return sprite;
  });
  return (phase: number | undefined) => {
    letters.forEach((z, i) => {
      z.visible = phase !== undefined;
      if (phase === undefined) return;
      const u = (phase + 1 - i * 0.17) % 1;
      const fade =
        T.MathUtils.smoothstep(u, 0, 0.09) *
        (1 - T.MathUtils.smoothstep(u, 0.72, 1));
      z.position.copy(f.head.position).applyMatrix4(f.body.matrix);
      z.position.x += 0.64 + 0.48 * u + 0.08 * Math.sin(u * 6.28);
      z.position.y += 0.57 + 1.54 * u;
      z.scale.setScalar((0.26 + 0.22 * u) * (0.8 + 0.2 * fade));
      z.material.rotation = 0.18 * Math.sin(6.28 * u);
      z.material.opacity = fade;
    });
  };
}
