import { rainbow } from "../render/rainbow";
import * as T from "three";
import { ball, box, group, line, shape } from "../core/shapes";
import { metal, timber, hide } from "./materials";

const gold = metal(0xd8a347),
  silver = metal(0xb4c2cc),
  ink = metal(0x2d3139),
  leather = hide(0x603523),
  teal = timber(0x226e65);
function hoop(p: T.Group, x: number, y: number, r: number, t: number) {
  shape(p, new T.TorusGeometry(r, t, 10, 40), gold, x, y);
}
function diamond(
  p: T.Group,
  x: number,
  y: number,
  z: number,
  size: number,
  color: number,
) {
  return shape(p, new T.OctahedronGeometry(size), metal(color, 0.25), x, y, z);
}
function motionClock() {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  return {
    get value() {
      return reduce.matches ? 0.56 : performance.now() * 0.001;
    },
  };
}

// Parallel edges, a shallow central ridge and a short chamfer at the tip.
// Each face has its own normal so the bevel catches light while turning.
const guardHeight = 0.249;
function blade(p: T.Group, length: number) {
  const vertices: number[] = [];
  const cross = [
    [-0.121, 0],
    [-0.096, 0.021],
    [0, 0.037],
    [0.096, 0.021],
    [0.121, 0],
    [0.096, -0.021],
    [0, -0.037],
    [-0.096, -0.021],
  ];
  const rings = [
    [guardHeight, 1],
    [1.739, 1],
    [1.82, 0.68],
    [1.878, 0.16],
  ];
  const point = (level: number, i: number) => {
    const [y, scale] = rings[level];
    const [x, z] = cross[i % cross.length];
    vertices.push(x * scale, y, z * scale);
  };
  for (let i = 0; i < cross.length; i++) {
    for (let j = 0; j < rings.length - 1; j++) {
      point(j, i);
      point(j, i + 1);
      point(j + 1, i);
      point(j + 1, i);
      point(j, i + 1);
      point(j + 1, i + 1);
    }
    point(3, i);
    point(3, i + 1);
    vertices.push(0, 1.88, 0);
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
  geo.computeVertexNormals();
  const clock = motionClock();
  const steel = metal(0xb6dcf7, 0.4);
  const brushed = steel.onBeforeCompile;
  steel.onBeforeCompile = (s, r) => {
    brushed(s, r);
    s.uniforms.shineTime = clock;
    s.fragmentShader =
      "uniform float shineTime;\n" +
      s.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
   float sweep=fract(shineTime*.48)*2.42-.18;
   float dist=localPoint.y-localPoint.x*.63-sweep;
   float gleam=.18*exp(-dist*dist*27.)+.8*exp(-dist*dist*260.);
   float bevel=smoothstep(.091,.103,abs(localPoint.x));
   float ridge=1.-smoothstep(.0,.006,abs(localPoint.x));
   outgoingLight+=vec3(.68,.89,1.)*(.14+.23*bevel+.19*ridge+gleam);
   #include <opaque_fragment>
  `,
      );
  };
  steel.customProgramCacheKey = () => "tideblade";
  const mesh = shape(p, geo, steel);
  mesh.name = "blade";
  // Swap the apparent edge widths while keeping the hilt, guard and glints at their original size.
  const width = length === 2 ? 1.3 : 1 / 1.3;
  mesh.scale.x = width;
  mesh.scale.y = length;
  mesh.position.y = guardHeight * (1 - length);
  // Small, camera-facing pinpoints. Both sides of the blade remain visible.
  for (const [x, y, z, size] of [
    [0.123, 0.64, 0.018, 0.33],
    [-0.123, 1.24, 0.018, 0.406],
    [0.087, 1.796, 0.018, 0.315],
    [-0.04, 0.352, 0.158, 0.22],
  ]) {
    const flare = new T.ShaderMaterial({
      uniforms: { shineTime: clock, height: { value: y } },
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      vertexShader: `
      varying vec2 coord;
      void main(){
       coord=uv*2.-1.;
       vec4 mv=modelViewMatrix[3];
       mv.xy+=position.xy*length(modelViewMatrix[0].xyz);
       gl_Position=projectionMatrix*mv;
      }`,
      fragmentShader: `
      uniform float shineTime,height;
      varying vec2 coord;
      void main(){
        float beat=.5+.5*cos(shineTime*5.4-height*7.6);
        float pulse=.15+.85*pow(beat,3.);
        vec2 p=abs(coord)/(.54+.46*pulse);
        float star=exp(-p.x*17.-p.y*1.98)+exp(-p.y*22.-p.x*2.5);
        float aura=exp(-dot(p,p)*9.);
        float alpha=(star*1.55+.66*aura)*pulse*(1.-smoothstep(.7,1.,length(p)));
        gl_FragColor=vec4(.83,.96,1.,alpha);
        #include <colorspace_fragment>
      }`,
    });
    const glint = shape(
      p,
      new T.PlaneGeometry(size, size),
      flare,
      y < 0.4 ? x : x * width,
      y < 0.4 ? y : guardHeight + (y - guardHeight) * length,
      z,
    );
    glint.castShadow = glint.receiveShadow = false;
    glint.renderOrder = 6;
  }
}

function sword(p: T.Group, length = 1) {
  box(p, leather, 0, 0, 0, 0.116, 0.48, 0.112, 0.04);
  for (let i = 0; i < 8; i++)
    box(
      p,
      i === 0 || i === 7 ? gold : leather,
      0,
      -0.173 + i * 0.052,
      0,
      0.132,
      0.037,
      0.127,
      0.013,
    ).rotation.z = -0.17;
  ball(p, gold, 0, -0.249, 0, 0.093);
  blade(p, length);
  box(p, gold, 0, guardHeight, 0, 0.65, 0.104, 0.145, 0.046);
  for (const s of [-1, 1])
    ball(p, gold, s * 0.298, 0.292, 0, 0.064, 0.11, 0.075).rotation.z =
      -s * 0.44;
  diamond(p, 0, 0.294, 0.043, 0.143, 0x1bc2cc);
}
function wand(p: T.Group) {
  box(p, timber(0x56355c), 0, 0.256, 0, 0.104, 1.432, 0.104, 0.052);
  ball(p, gold, 0, -0.461, 0, 0.078);
  for (const y of [-0.254, 0.237, 0.807, 0.879])
    ball(p, gold, 0, y, 0, 0.077, 0.034, 0.077);
  const filigree = Array.from(
    { length: 24 },
    (_, i): [number, number, number] => [
      0.056 * Math.sin(i * 0.59),
      0.276 + 0.022 * i,
      0.056 * Math.cos(i * 0.59),
    ],
  );
  line(p, gold, 0.009, ...filigree);
  hoop(p, 0, 1.267, 0.311, 0.041);
  const gem = diamond(p, 0, 1.268, 0, 0.209, 0x37d6d5);
  gem.scale.y = 1.39;
  for (const s of [-1, 1]) {
    ball(p, gold, s * 0.323, 1.27, 0, 0.084);
    for (let i = 0; i < 3; i++)
      ball(
        p,
        0xffead0,
        s * (0.257 + i * 0.086),
        1.026 + i * 0.078,
        0,
        0.042,
        0.139 - i * 0.014,
        0.049,
      ).rotation.z = -s * 1.06;
  }
  diamond(p, 0, 1.634, 0, 0.093, 0xffba36);
}
function bow(p: T.Group) {
  for (const s of [-1, 1]) {
    line(
      p,
      timber(0x794020),
      0.04,
      [0, 0, 0],
      [0.057, 0.315 * s, 0],
      [0.235, 0.642 * s, 0],
      [0.25, 0.819 * s, 0],
    );
    ball(p, gold, 0.25, 0.82 * s, 0, 0.062);
    ball(p, gold, 0.016, 0.195 * s, 0, 0.073, 0.043, 0.073);
    line(
      p,
      cream,
      0.01,
      [0.25, s * 0.82, 0],
      [0.348, s * 0.4, 0],
      [0.454, 0, 0],
    );
    box(
      p,
      teal,
      0.397,
      0.045 * s,
      0.071,
      0.182,
      0.067,
      0.04,
      0.014,
    ).rotation.z = s * 0.278;
  }
  box(p, leather, 0, 0, 0, 0.121, 0.34, 0.119, 0.046);
  for (let i = 0; i < 6; i++)
    box(
      p,
      i % 2 ? leather : teal,
      0,
      -0.132 + 0.052 * i,
      0,
      0.125,
      0.039,
      0.125,
      0.013,
    ).rotation.z = 0.24;
  box(p, gold, -0.124, 0, 0.072, 1.185, 0.042, 0.042, 0.02);
  shape(
    p,
    new T.ConeGeometry(0.101, 0.246, 4),
    silver,
    -0.716,
    0,
    0.071,
  ).rotation.z = Math.PI / 2;
}
const cream = 0xfff1cb;
function blaster(p: T.Group, id: "pistol" | "rifle" | "rocket" | "sniper") {
  const small = id === "pistol",
    rocket = id === "rocket",
    scope = id === "sniper";
  const paint = metal(
    { pistol: 0x954434, rifle: 0x345864, rocket: 0x646a38, sniper: 0x484460 }[
      id
    ],
    0.44,
  );
  const tube = (
    x: number,
    y: number,
    r: number,
    l: number,
    c: number | T.Material,
  ) => {
    const piece = shape(p, new T.CylinderGeometry(r, r, l, 24), c, x, y);
    piece.rotation.z = Math.PI / 2;
  };
  box(p, ink, 0, 0, 0, 0.163, 0.421, 0.144, 0.048).rotation.z = -0.206;
  box(p, paint, 0.024, -0.146, 0, 0.185, 0.071, 0.16, 0.022);
  for (let i = 0; i < 5; i++)
    box(
      p,
      leather,
      0.02 - i * 0.006,
      -0.092 + 0.034 * i,
      0,
      0.139,
      0.023,
      0.156,
      0.008,
    ).rotation.z = -0.12;
  if (rocket) {
    tube(-0.193, 0.288, 0.184, 1.68, paint);
    for (const x of [-0.857, -0.414, 0.318, 0.565])
      tube(x, 0.288, 0.203, 0.088, ink);
    for (let i = 0; i < 5; i++)
      tube(-0.75 + i * 0.042, 0.288, 0.19, 0.016, ink);
    tube(0.654, 0.288, 0.229, 0.151, gold);
    tube(-1.021, 0.288, 0.226, 0.142, ink);
    tube(-1.108, 0.288, 0.169, 0.046, 0xf97336);
    shape(
      p,
      new T.ConeGeometry(0.148, 0.312, 18),
      0xef5835,
      -1.287,
      0.288,
    ).rotation.z = Math.PI / 2;
    box(p, ink, -0.202, 0.519, 0, 0.252, 0.117, 0.135, 0.03);
    ball(p, gold, -0.343, 0.52, 0, 0.061);
    return;
  }
  const length = small ? 0.64 : 1.054;
  box(p, ink, 0.114 - length / 2, 0.187, 0, length, 0.234, 0.196, 0.051);
  box(
    p,
    paint,
    0.114 - length / 2,
    0.252,
    0,
    length + 0.023,
    0.182,
    0.207,
    0.049,
  );
  tube(
    0.083 - length,
    0.231,
    0.09,
    small ? 0.207 : scope ? 1.075 : 0.512,
    silver,
  );
  const end = small ? -0.659 : scope ? -1.485 : -1.223;
  tube(end, 0.231, 0.105, 0.163, ink);
  tube(end - 0.083, 0.231, 0.093, 0.044, 0xff8135);
  for (let i = 0; i < 5; i++)
    box(
      p,
      ink,
      0.024 - i * 0.041,
      0.253,
      0,
      0.018,
      0.1,
      0.212,
      0.006,
    ).rotation.z = -0.29;
  for (const side of [-1, 1]) {
    for (const x of [-0.047, 0.21 - length])
      ball(p, silver, x, 0.181, side * 0.103, 0.016, 0.016, 0.007);
    box(p, ink, -0.346, 0.242, side * 0.105, 0.201, 0.052, 0.012, 0.006);
  }
  line(
    p,
    ink,
    0.015,
    [-0.04, 0.004, 0],
    [-0.193, 0.003, 0],
    [-0.218, 0.092, 0],
  );
  if (small) {
    box(p, ink, -0.469, 0.368, 0, 0.069, 0.057, 0.112, 0.012);
    return;
  }
  box(p, ink, 0.329, 0.159, 0, 0.521, 0.173, 0.16, 0.036);
  box(p, paint, 0.528, 0.109, 0, 0.246, 0.32, 0.188, 0.049).rotation.z = -0.158;
  box(p, ink, -0.415, -0.022, 0, 0.178, 0.342, 0.144, 0.028).rotation.z =
    -0.257;
  box(p, paint, -0.453, -0.157, 0, 0.21, 0.064, 0.165, 0.017).rotation.z =
    -0.257;
  box(p, ink, 0.659, 0.121, 0, 0.047, 0.308, 0.19, 0.019).rotation.z = -0.158;
  for (let i = 0; i < 5; i++)
    box(p, ink, -0.639 - i * 0.051, 0.308, 0, 0.025, 0.071, 0.216, 0.008);
  if (scope) {
    box(p, ink, -0.257, 0.396, 0, 0.235, 0.135, 0.117, 0.019);
    tube(-0.287, 0.516, 0.086, 0.761, ink);
    for (const x of [-0.636, 0.067]) tube(x, 0.516, 0.119, 0.137, paint);
    tube(-0.705, 0.516, 0.086, 0.013, metal(0x2f849a, 0.27));
    for (const x of [-0.52, -0.046]) tube(x, 0.516, 0.095, 0.036, silver);
    shape(
      p,
      new T.CylinderGeometry(0.058, 0.058, 0.063, 18),
      ink,
      -0.288,
      0.62,
      0,
    );
  } else box(p, ink, -0.352, 0.39, 0, 0.421, 0.112, 0.115, 0.025);
}
// Use door-local coordinates so the diagonal rays turn with the door.
// The showcase stays live while the world clock is paused.
function rainbowLight() {
  return new T.ShaderMaterial({
    uniforms: { time: motionClock() },
    vertexShader: `
      varying vec2 panel;
      void main() {
        panel = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,
    fragmentShader: `
      uniform float time;
      varying vec2 panel;

      ${rainbow}
      void main() {
        float along = dot(panel, vec2(.7071, .7071));
        float across = dot(panel, vec2(-.7071, .7071)) - time * .046;
        vec3 rgb=rainbow(across,along);
        vec2 inset = vec2(.487, .8165) - abs(panel);
        rgb *= .65 + .35 * smoothstep(0., .078, min(inset.x, inset.y));
        gl_FragColor = vec4(rgb, 1.);
        #include <colorspace_fragment>
      }`,
  });
}

function portal(p: T.Group) {
  box(p, teal, 0, 0.876, 0, 1.25, 1.968, 0.206, 0.094);
  box(p, gold, 0, 0.917, 0.064, 1.078, 1.767, 0.159, 0.071);
  box(p, rainbowLight(), 0, 0.917, 0.103, 0.974, 1.633, 0.116, 0.049);
  const hinge = group(p, -0.489, 0.92, 0.18);
  hinge.name = "door-leaf";
  hinge.rotation.y = -1.148;
  box(hinge, timber(0x226e5e), 0.483, 0, 0, 0.958, 1.637, 0.097, 0.047);
  for (const side of [-1, 1]) {
    box(hinge, gold, 0.476, 0.384 * side, 0.041, 0.798, 0.629, 0.045, 0.036);
    box(hinge, teal, 0.476, 0.384 * side, 0.058, 0.728, 0.569, 0.052, 0.025);
  }
  for (const y of [-0.61, 0.61]) {
    shape(
      hinge,
      new T.CylinderGeometry(0.036, 0.036, 0.238, 20),
      gold,
      0,
      y,
      0,
    );
    box(hinge, gold, 0.086, y, 0.062, 0.182, 0.076, 0.024, 0.008);
    for (const x of [0.046, 0.136]) ball(hinge, ink, x, y, 0.076, 0.012);
  }
  box(hinge, gold, 0.814, 0, 0.064, 0.099, 0.264, 0.046, 0.021);
  ball(hinge, gold, 0.814, 0, 0.122, 0.071);
  box(p, leather, 0, -0.075, 0.071, 1.36, 0.119, 0.398, 0.046);
  diamond(p, 0, 1.843, 0.109, 0.169, 0xffbc4c);
}
const builders = {
  sword,
  longSword: (p: T.Group) => sword(p, 2),
  wand,
  bow,
  pistol: (p: T.Group) => blaster(p, "pistol"),
  rifle: (p: T.Group) => blaster(p, "rifle"),
  rocket: (p: T.Group) => blaster(p, "rocket"),
  sniper: (p: T.Group) => blaster(p, "sniper"),
  portal,
};
export type Prop = keyof typeof builders;
export type Weapon = Exclude<Prop, "portal">;
const models = new Map<Prop, T.Group>();
export function prop(id: Prop) {
  let template = models.get(id);
  if (!template) {
    template = new T.Group();
    builders[id](template);
    models.set(id, template);
  }
  return template.clone();
}
export function held(id: Weapon) {
  const model = prop(id);
  model.scale.setScalar(id === "pistol" ? 1 : 0.82);
  // The handle origin lies inside the right paw. Lift blades away from the face.
  if (id === "longSword") model.rotation.set(1.66, 0, -0.68);
  else if (id === "wand" || id === "sword") model.rotation.set(1.32, 0, -0.79);
  else if (id === "bow") model.rotation.set(0.92, 2.32, -0.24);
  else model.rotation.set(0.82, 2.14, 0.21);
  return model;
}
