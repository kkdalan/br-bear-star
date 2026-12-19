import * as T from "three";
import type { Actor } from "../characters/controller";

// Give each point a white core and keep the colour in the soft outer light.
function glint(tint: string) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const c = canvas.getContext("2d")!;
  c.translate(64, 64);
  const halo = c.createRadialGradient(0, 0, 0, 0, 0, 64);
  halo.addColorStop(0, "#ffffff");
  halo.addColorStop(0.2, tint + "db");
  halo.addColorStop(0.47, tint + "5c");
  halo.addColorStop(1, tint + "00");
  c.fillStyle = halo;
  c.fillRect(-64, -64, 128, 128);
  const core = c.createRadialGradient(0, 0, 5, 0, 0, 37);
  core.addColorStop(0, "white");
  core.addColorStop(0.48, "#fffff7");
  core.addColorStop(1, tint);
  c.fillStyle = core;
  c.beginPath();
  c.moveTo(0, -37);
  for (let i = 0; i < 4; i++) {
    c.quadraticCurveTo(3, -3, 37, 0);
    c.rotate(Math.PI / 2);
  }
  c.fill();
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  return texture;
}

export function flightStars() {
  const gold = glint("#ffdb52"),
    blue = glint("#56edff");
  const group = new T.Group();
  const stars = Array.from({ length: 16 }, (_, i) => {
    const star = new T.Sprite(
      new T.SpriteMaterial({
        map: i % 3 ? gold : blue,
        transparent: true,
        depthWrite: false,
        toneMapped: false,
        fog: false,
      }),
    );
    group.add(star);
    return star;
  });
  return (actor: Actor) => {
    const flight = actor.magic;
    if (!flight) {
      group.removeFromParent();
      return;
    }
    if (group.parent !== actor.model.root) actor.model.root.add(group);
    const t = flight.age;
    const lean = Math.sin(actor.model.body.rotation.x);
    const fade = Math.min(1, flight.height + 0.15);
    stars.forEach((s, i) => {
      const u = (t * 0.78 + i * 0.38197) % 1;
      const angle = t * 1.9 + i * 2.4;
      const r = 0.8 + 0.27 * Math.sin(angle * 0.58);
      // Rise around the feet and drift behind the shoulders in forward flight.
      s.position.set(
        r * Math.cos(angle),
        0.15 + u * (2.6 - 0.75 * lean),
        r * Math.sin(angle) - lean * (0.65 + 1.65 * u),
      );
      const pulse = (0.5 + 0.5 * Math.sin(t * (7 + (i % 4)) + i * 2.4)) ** 3;
      const life = T.MathUtils.smoothstep(Math.min(u, 1 - u), 0, 0.19);
      s.scale.setScalar((0.2 + 0.036 * (i % 4)) * (0.86 + 0.32 * pulse));
      s.material.opacity = life * fade * (0.78 + 0.22 * pulse);
      s.material.rotation = 0.24 * Math.sin(2 * angle);
    });
  };
}
