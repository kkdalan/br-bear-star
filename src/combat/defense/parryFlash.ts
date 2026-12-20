import * as T from "three";
let glint: T.CanvasTexture | undefined;
function burst() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  g.translate(128, 128);
  const gradient = g.createRadialGradient(0, 0, 3, 0, 0, 124);
  gradient.addColorStop(0, "#fffff9");
  gradient.addColorStop(0.18, "#ffe786eb");
  gradient.addColorStop(0.47, "#ffbd4566");
  gradient.addColorStop(1, "#ffa22900");
  g.fillStyle = gradient;
  g.fillRect(-128, -128, 256, 256);
  for (let j = 0; j < 16; j++) {
    const r = j % 4 === 0 ? 124 : j % 2 === 0 ? 96 : 72;
    g.rotate(Math.PI / 8);
    g.fillStyle = j % 2 ? "#ffe366" : "#fffcdb";
    g.beginPath();
    g.moveTo(3, -8);
    g.lineTo(r, 0);
    g.lineTo(3, 8);
    g.fill();
  }
  g.lineWidth = 3;
  g.strokeStyle = "#ffed9c";
  g.beginPath();
  g.arc(0, 0, 53, 0, Math.PI * 2);
  g.stroke();
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  return map;
}
export function parryFlash(scene: T.Scene) {
  const flash = new T.Sprite(
    new T.SpriteMaterial({
      map: (glint ??= burst()),
      transparent: true,
      depthWrite: false,
      depthTest: false,
      toneMapped: false,
    }),
  );
  flash.visible = false;
  flash.renderOrder = 8;
  scene.add(flash);
  let t = 1;
  return {
    fire(position: T.Vector3, dir: T.Vector3) {
      t = 0;
      flash.position.copy(position).addScaledVector(dir, -0.84);
      flash.position.y += 1.14;
    },
    hide() {
      t = 1;
      flash.visible = false;
    },
    tick(dt: number) {
      if (t >= 0.39) return;
      t += dt;
      flash.visible = t < 0.39;
      flash.scale.setScalar(1.25 + 1.72 * Math.sqrt(Math.min(1, t / 0.32)));
      flash.material.rotation = 0.12 + 0.59 * t;
      flash.material.opacity = 1 - T.MathUtils.smoothstep(t, 0.086, 0.39);
    },
  };
}
