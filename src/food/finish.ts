import * as T from "three";
import { texture } from "../render/grain";
export function crumb(color: T.ColorRepresentation) {
  const mat = texture(color, 0.92, 0.52, 1.46);
  mat.side = T.DoubleSide;
  return mat;
}

type Temperature = "hot" | "cold" | "room";
const maps = new Map<Temperature, T.CanvasTexture>();
function spriteMap(temp: Temperature) {
  const prior = maps.get(temp);
  if (prior) return prior;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(64, 64, 1, 64, 64, 64);
  g.addColorStop(0, "#ffffff");
  g.addColorStop(0.44, "#ffffff68");
  g.addColorStop(1, "#ffffff00");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  if (temp === "cold") {
    ctx.translate(64, 64);
    ctx.fillStyle = "#ffffff";
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      ctx.beginPath();
      ctx.moveTo(-10, 0);
      ctx.quadraticCurveTo(-3, -6, 0, -62);
      ctx.quadraticCurveTo(3, -6, 10, 0);
      ctx.fill();
    }
  }
  const map = new T.CanvasTexture(canvas);
  maps.set(temp, map);
  return map;
}
export function atmosphere(food: T.Group, temp: Temperature, height: number) {
  const steam = temp === "hot";
  const particles = Array.from(
    { length: steam ? 15 : temp === "cold" ? 4 : 0 },
    (_, i) => {
      const sprite = new T.Sprite(
        new T.SpriteMaterial({
          map: spriteMap(temp),
          transparent: true,
          depthWrite: false,
          color: steam ? 0xfff8e9 : 0xebfcff,
          blending: steam ? T.NormalBlending : T.AdditiveBlending,
        }),
      );
      sprite.name = steam ? "steam" : "glint";
      sprite.renderOrder = 4;
      food.add(sprite);
      return sprite;
    },
  );
  function tick(time: number, top = height, opacity = 1) {
    particles.forEach((sprite, i) => {
      const phase = (time * 0.61 + i * 0.382) % 1;
      if (steam) {
        const channel = (i % 3) - 1;
        sprite.position.set(
          channel * 0.103 +
            Math.sin(phase * 6.21 + channel * 2 + time) *
              (0.015 + 0.045 * phase),
          top * 0.8 + 0.367 * phase,
          0.019 * Math.cos(i * 9),
        );
        sprite.scale.set(0.084 + 0.104 * phase, 0.174 + 0.156 * phase, 1);
        sprite.material.rotation = Math.cos(time + i * 0.41 + phase * 4) * 0.37;
        sprite.material.opacity = 0.29 * Math.sin(Math.PI * phase) * opacity;
      } else {
        const strength =
          0.15 +
          0.85 * Math.pow(0.5 + 0.5 * Math.sin(time * 3.64 + i * 1.71), 4);
        sprite.position.set(
          (i % 2 ? 1 : -1) * (i < 2 ? 0.146 : 0.094),
          i < 2 ? top * 0.6 : -0.045 + 0.031 * (i - 2),
          i < 2 ? 0.147 : 0.2,
        );
        sprite.scale.setScalar(0.044 + 0.092 * strength);
        sprite.material.rotation = 0.17 * Math.sin(time + i);
        sprite.material.opacity = strength * opacity;
      }
    });
  }
  tick(0);
  return {
    tick,
    dispose() {
      particles.forEach((s) => s.material.dispose());
    },
  };
}
