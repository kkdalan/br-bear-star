import { CanvasTexture, SRGBColorSpace, Vector2 } from "three";
import { chart, links } from "../world/regions/stars/chart";

// One shared chart on the celestial sphere. Coordinates around the pole are
// in the tangent disc of a stereographic projection, not metres in the scene.
type Dot = [number, number];
const size = 2048;
const angle = -0.57;
const overhead: Dot[] = chart.map((p) => [(p.x - 3) * 6.5, (p.z - 2) * 6.5]);

// Invert starFigures' stereographic projection at the star we land on.
// A point at height h along this ray has horizontal offset h * gateSlope.
const pole = new Vector2(...overhead[0])
  .rotateAround(new Vector2(), angle)
  .divideScalar(size * 0.75);
export const gateSlope = pole.multiplyScalar(2 / (1 - pole.lengthSq()));

function paint() {
  const map = document.createElement("canvas");
  map.width = map.height = size;
  const c = map.getContext("2d")!;
  c.fillStyle = "black";
  c.fillRect(0, 0, size, size);
  c.translate(size / 2, size / 2);
  c.lineCap = "round";
  c.lineJoin = "round";
  c.globalCompositeOperation = "lighter";

  function figure(
    x: number,
    y: number,
    angle: number,
    points: Dot[],
    paths: number[][],
    warm = true,
  ) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    const tint = warm ? "#ffc676" : "#9bcaff";
    c.beginPath();
    for (const path of paths) {
      c.moveTo(...points[path[0]]);
      for (const i of path.slice(1)) c.lineTo(...points[i]);
    }
    c.strokeStyle = tint;
    c.lineWidth = 1.8;
    c.globalAlpha = 0.08;
    c.stroke();
    c.lineWidth = 0.66;
    c.globalAlpha = 0.69;
    c.stroke();
    c.globalAlpha = 1;
    points.forEach(([u, v], i) => {
      c.save();
      c.translate(u, v);
      c.rotate(-angle);
      const r = i === 0 ? 0.62 : 0.37 + 0.11 * Math.cos(i * 4.6);
      c.scale(r, r);
      const light = c.createRadialGradient(0, 0, 0, 0, 0, 26);
      light.addColorStop(0, "#ffffff");
      light.addColorStop(0.12, "#fff8dd");
      light.addColorStop(0.25, tint + "9a");
      light.addColorStop(0.45, tint + "55");
      light.addColorStop(0.69, tint + "1d");
      light.addColorStop(1, tint + "00");
      c.fillStyle = light;
      c.fillRect(-26, -26, 52, 52);
      for (let j = 0; j < 8; j++) {
        const length = j % 2 ? 12 : 27;
        c.rotate(Math.PI / 4);
        const ray = c.createLinearGradient(0, 0, 0, length);
        ray.addColorStop(0, "white");
        ray.addColorStop(0.47, tint + "b5");
        ray.addColorStop(1, tint + "00");
        c.beginPath();
        c.moveTo(-2, 0);
        c.lineTo(0, length);
        c.lineTo(2, 0);
        c.fillStyle = ray;
        c.fill();
      }
      c.restore();
    });
    c.restore();
  }
  // The seven lights overhead trace the same routes as the walkable paths.
  figure(0, 0, angle, overhead, links);
  const ladle: Dot[] = [
    [-174, 24],
    [-108, -23],
    [-51, -27],
    [14, -1],
    [62, 74],
    [159, 56],
    [176, -42],
  ];
  const crown: Dot[] = [
    [-147, -52],
    [-77, 42],
    [-5, -17],
    [62, 52],
    [129, -49],
  ];
  const wings: Dot[] = [
    [0, 3],
    [-166, -31],
    [-73, 11],
    [65, -15],
    [138, 28],
    [5, -86],
    [-18, 95],
  ];
  const kite: Dot[] = [
    [0, -85],
    [-80, 7],
    [-1, 71],
    [67, 3],
    [-6, 134],
    [33, 181],
  ];
  figure(0, -492, -0.23, ladle, [[0, 1, 2, 3, 4, 5, 6, 3]]);
  figure(508, -69, 1.38, crown, [[0, 1, 2, 3, 4]], false);
  figure(
    -485,
    75,
    -1.14,
    wings,
    [
      [1, 2, 0, 3, 4],
      [5, 0, 6],
    ],
    false,
  );
  figure(38, 478, 2.46, kite, [
    [0, 1, 2, 3, 0],
    [2, 4, 5],
  ]);
  figure(486, 408, -0.73, ladle, [[0, 1, 2, 3, 4, 5, 6, 3]], false);
  figure(-408, -461, 0.91, crown, [[0, 1, 2, 3, 4]]);
  figure(412, -511, 1.63, wings, [
    [1, 2, 0, 3, 4],
    [5, 0, 6],
  ]);
  figure(
    -459,
    422,
    -2.9,
    kite,
    [
      [0, 1, 2, 3, 0],
      [2, 4, 5],
    ],
    false,
  );
  const texture = new CanvasTexture(map);
  texture.colorSpace = SRGBColorSpace;
  texture.flipY = false;
  return texture;
}
export const starReveal = { value: 0 };
export const constellations = { value: paint() };
export const starDrawing = `
  uniform sampler2D constellations;
  vec3 starFigures(vec3 direction, float night, float time){
    // The camera's forward elevation controls the reveal. A wide field
    // of view alone must never bring figures down to the horizon.
    float look=smoothstep(.29,.62,-viewMatrix[1][2]);
    float fade=look*smoothstep(.37,.66,direction.y)*smoothstep(.48,.93,night);
    if(fade<=0.) return vec3(0.);
    vec2 uv=.5+.75*direction.xz/(1.+direction.y);
    vec3 shape=texture2D(constellations,uv).rgb;
    // Leave headroom for the star field behind the chart.
    float pulse=.45+.035*sin(1.72*time+dot(direction.xz,vec2(31.,47.)));
    return shape*pulse*fade;
  }
`;
