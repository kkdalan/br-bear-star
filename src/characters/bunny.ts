import * as T from "three";
import { ball, group, line, shape, lathe, type Point } from "../core/shapes";
import { coat } from "./coat";
import { groom } from "./groom";
import { fabric } from "./textiles";
import { worldScale } from "../config/settings";

// A continuous cheek, forehead and muzzle. Fit the nose, whiskers and inset
// eyes to the same surface so the profile still works during a turn.
function face(head: T.Group) {
  const soft = (x: number, y: number) => Math.exp(-x * x - y * y);
  const width = (y: number) =>
    0.771 -
    0.141 * y +
    0.041 * soft((y + 0.171) / 0.286, 0) +
    0.056 * soft((y - 0.544) / 0.195, 0);
  // The bridge slopes forward from the brow to the nose. Keep the pair
  // of whisker pads full below it instead of stretching the entire face.
  function depth(x: number, y: number, z: number) {
    if (z < 0) return (0.862 - 0.158 * y) * z;
    const r = Math.abs(x);
    const bridge = 0.209 * soft(x / 0.48, (y + 0.148) / 0.548);
    const pad = 0.214 * soft((r - 0.183) / 0.426, (y + 0.276) / 0.312);
    const chin = 0.194 * soft(x / 0.525, (y + 0.531) / 0.233);
    const socket = 0.066 * soft((r - 0.427) / 0.158, (y - 0.126) / 0.138);
    const brow = 0.076 * soft((r - 0.499) / 0.222, (y - 0.252) / 0.067);
    const nose = 0.012 * soft(x / 0.16, (y + 0.181) / 0.081);
    const cleft = 0.027 * soft(x / 0.08, (y + 0.314) / 0.134);
    return (
      0.822 * z +
      (bridge + pad + chin + brow - socket + nose - cleft) *
        T.MathUtils.smoothstep(z, 0, 0.51)
    );
  }
  function front(x: number, y: number) {
    return depth(
      x,
      y,
      Math.sqrt(Math.max(0, 1 - (x / width(y)) ** 2 - (y / 0.767) ** 2)),
    );
  }
  const geo = new T.SphereGeometry(1, 144, 96);
  const p = geo.attributes.position;
  for (let j = 0; j < p.count; j++) {
    const y = 0.767 * p.getY(j),
      x = p.getX(j) * width(y),
      z = p.getZ(j);
    p.setXYZ(j, x, y, depth(x, y, z));
  }
  geo.computeVertexNormals();
  groom(
    shape(head, geo, coat(0xc2b2a6, "bunny")),
    91200,
    0.145,
    false,
    "bunny",
  );
  const eyes: T.Group[] = [];
  const spot = (x: number, y: number, d = 0.009): Point => [
    x,
    y,
    front(x, y) + d,
  ];
  // A rounded triangular nose with a softly indented top. Follow the
  // curvature of the muzzle so the lower point meets the philtrum.
  const nose = new T.SphereGeometry(1, 48, 32);
  const np = nose.attributes.position;
  for (let j = 0; j < np.count; j++) {
    const h = np.getY(j);
    const x = 0.146 * np.getX(j) * (1 + 0.445 * h);
    const y =
      -0.181 + 0.089 * h - 0.009 * Math.exp(-540 * x * x) * Math.max(0, h);
    np.setXYZ(j, x, y, front(x, y) + 0.004 + 0.053 * np.getZ(j));
  }
  nose.computeVertexNormals();
  groom(shape(head, nose, coat(0xffc7be)), 1150, 0.012, false);
  // One short, straight stitch. Keep its ends at the same depth so it
  // stays vertical in three-quarter view, including while talking.
  const seamZ = front(0, -0.286) + 0.019;
  line(
    head,
    0x965949,
    0.0068,
    [0, -0.218, seamZ],
    [0, -0.265, seamZ],
    [0, -0.336, seamZ],
  );
  // The iris and pupil share one curved cornea, with a dark limbal ring.
  const iris = new T.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.3,
    clearcoat: 0.145,
    clearcoatRoughness: 0.16,
  });
  iris.onBeforeCompile = (shader) => {
    shader.vertexShader =
      "varying vec3 cornea;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\ncornea=position/vec3(.133,.106,.085); cornea.x+=uv.x;",
      );
    shader.fragmentShader =
      "varying vec3 cornea;\n" +
      shader.fragmentShader
        .replace(
          "#include <color_fragment>",
          `
    #include <color_fragment>
    vec2 c=cornea.xy*vec2(1.014,.971)-vec2(0.,.025);
    float r=length(c);
    float a=atan(c.y,c.x);
    float streak=cos(a*47.+3.*sin(23.*a)+r*7.)*.23+.78;
    vec3 amber=vec3(.114,.057,.026)*(.59+.41*streak)*(1.-.76*cornea.y);
    vec3 ring=mix(amber,vec3(.013,.006,.01),smoothstep(.767,.944,r));
    diffuseColor.rgb=mix(vec3(.009,.006,.008),ring,smoothstep(.583,.678,r));
    `,
        )
        .replace(
          "#include <opaque_fragment>",
          `
    vec2 g=cornea.xy-vec2(-.22,.245);
    float windowLight=exp(-pow(abs(g.y-.146)*5.4,2.)-g.x*g.x*2.5);
    outgoingLight*=.9-.38*smoothstep(.36,.94,cornea.y);
    outgoingLight+=vec3(.077,.088,.114)*windowLight+.704*exp(-dot(g,g)*131.);
    #include <opaque_fragment>`,
        );
  };
  const hair = new T.MeshStandardMaterial({
    color: 0xffebda,
    transparent: true,
    opacity: 0.289,
    depthWrite: false,
  });
  for (const side of [-1, 1]) {
    const eye = group(head, ...spot(0.425 * side, 0.126, 0.009));
    eyes.push(eye);
    eye.rotation.set(-0.119, side * 0.698, side * 0.043, "YXZ");
    // Carry the eyelids and scleral rim along the same curved edge.
    // The narrow inner corner slopes down towards the bridge.
    const outline = (x: number, y: number, z: number): Point => {
      const inner = Math.max(-side * x, 0);
      return [
        0.132 * x * (1 + 0.035 * inner ** 6),
        0.106 * y - 0.036 * inner ** 6 + 0.008 * side * x,
        0.016 + 0.055 * z + 0.034 * inner ** 2,
      ];
    };
    const lens = new T.SphereGeometry(1, 64, 42);
    const points = lens.attributes.position;
    for (let j = 0; j < points.count; j++) {
      // Aim both pupils slightly inward, independently of the sloping lids.
      lens.attributes.uv.setX(j, side * 0.111);
      points.setXYZ(
        j,
        ...outline(points.getX(j), points.getY(j), points.getZ(j)),
      );
    }
    lens.computeVertexNormals();
    shape(eye, lens, iris);
    for (const lid of [-1, 1]) {
      const edge = Array.from({ length: 17 }, (_, j) => {
        const a = (j * Math.PI) / 16;
        return outline(Math.cos(a), lid * Math.sin(a), 0.062);
      });
      line(
        eye,
        lid > 0 ? 0x3a2922 : 0x83675b,
        lid > 0 ? 0.009 : 0.005,
        ...edge,
      );
    }
    for (let j = 0; j < 6; j++) {
      const y = -0.23 - 0.021 * j,
        reach = side * (0.82 + 0.14 * Math.sin(j * 4));
      line(
        head,
        hair,
        0.00168,
        spot(side * 0.196, y),
        [side * 0.31, y + 0.036, 1.225 - 0.016 * j],
        [reach * 0.78, y + 0.138 - j * 0.042, 1.323 - 0.028 * j],
        [reach, y + 0.171 - j * 0.078, 1.351 - 0.043 * j],
      ).name = "whisker";
    }
  }
  return eyes;
}

// Sweep a cupped cross section along two different spines. The far ear
// rolls out and down, carrying the inner lining over the same fold.
function longEar(head: T.Group, s: number) {
  const ear = group(head, s * 0.297, 0.458, s < 0 ? -0.09 : -0.013);
  ear.rotation.order = "ZXY";
  ear.rotation.y = s < 0 ? -0.753 : -0.036;
  const path = new T.CatmullRomCurve3(
    (s < 0
      ? [
          [0, -0.126, 0],
          [-0.121, 0.34, -0.025],
          [-0.304, 0.935, -0.041],
          [-0.569, 1.334, 0.016],
        ]
      : [
          [0, -0.126, 0],
          [0.091, 0.317, 0],
          [0.178, 0.586, 0.035],
          [0.36, 0.803, 0.097],
          [0.609, 0.769, 0.217],
          [0.864, 0.421, 0.343],
        ]
    ).map(([x, y, z]) => new T.Vector3(x, y, z)),
  );
  const geo = new T.SphereGeometry(1, 48, 64);
  const { position: p, uv } = geo.attributes;
  for (let i = 0; i < p.count; i++) {
    const v = (p.getY(i) + 1) / 2;
    const centre = path.getPointAt(v),
      d = path.getTangentAt(v);
    const across = new T.Vector3(d.y, -d.x, 0).normalize();
    const x = p.getX(i),
      z = p.getZ(i);
    const w =
      s < 0
        ? 0.326 + 0.196 * v
        : 0.307 -
          0.134 * T.MathUtils.smoothstep(v, 0.31, 0.714) +
          0.132 * T.MathUtils.smoothstep(v, 0.7, 1);
    const inside = Math.max(0, z) * Math.exp(-2.5 * x * x);
    centre.addScaledVector(across, w * x);
    p.setXYZ(i, centre.x, centre.y, centre.z + 0.2 * z - 0.196 * inside);
    uv.setXY(
      i,
      v,
      inside * (s < 0 ? 1.38 : 1 - T.MathUtils.smoothstep(v, 0.49, 0.73)),
    );
  }
  geo.computeVertexNormals();
  groom(
    shape(ear, geo, coat(0xbaa99b, "bunnyEar")),
    22200,
    0.109,
    false,
    "bunnyEar",
  );
  return ear;
}
function ribbon(head: T.Group) {
  const peach = fabric(0xffbcaa, 46, 24, true);
  peach.side = T.DoubleSide;
  const knot = group(head, -0.583, 0.713, 0.044);
  knot.rotation.set(-0.393, -1.006, 0.284, "YXZ");
  // Fold each strip back on itself. The near and far sides are visible
  // around the open edge, with a tight pleat at the knot.
  for (const s of [-1, 1]) {
    const loop = new T.PlaneGeometry(1, 1, 60, 24);
    const p = loop.attributes.position;
    for (let j = 0; j < p.count; j++) {
      const a = (p.getX(j) + 0.5) * Math.PI * 2,
        h = p.getY(j) * 2;
      const out = (1 - Math.cos(a)) / 2;
      const fold = 0.051 * Math.cos(h * 5) * (1 - out * 0.67);
      p.setXYZ(
        j,
        s * (0.027 + 0.37 * out - 0.068 * out * h ** 4),
        h * (0.053 + 0.103 * out) + 0.018 * out,
        0.122 * Math.sin(a) + fold - 0.036 * out - 0.06 * h * h * out,
      );
    }
    loop.computeVertexNormals();
    shape(knot, loop, peach);
    for (const row of [1, 23]) {
      const edge = Array.from({ length: 30 }, (_, i): Point => {
        const id = row * 61 + i + 1;
        return [p.getX(id), p.getY(id), p.getZ(id) + 0.001];
      });
      line(knot, 0xffc2ac, 0.0034, ...edge);
    }
    const tail = new T.PlaneGeometry(1, 1, 14, 26);
    const q = tail.attributes.position;
    for (let j = 0; j < q.count; j++) {
      const a = q.getX(j),
        t = 0.5 - q.getY(j);
      q.setXYZ(
        j,
        a * (0.138 + 0.109 * t) + s * t * (s < 0 ? 0.248 : 0.129),
        -(s < 0 ? 0.33 : 0.182) * t + 0.034 * a * s,
        0.031 * Math.cos(a * 5) +
          t * (s < 0 ? 0.152 : 0.086) -
          0.076 * t * t -
          0.025,
      );
    }
    tail.computeVertexNormals();
    shape(knot, tail, peach);
  }
  const band = lathe(knot, peach, [
    [0, -0.05],
    [0.062, -0.049],
    [0.067, -0.028],
    [0.062, 0],
    [0.066, 0.033],
    [0.057, 0.05],
    [0, 0.05],
  ]);
  band.rotation.z = Math.PI / 2;
  band.position.z = 0.017;
}

// The hock and broad, forward-projecting toes move around the same hip.
// The heel tucks back into the haunch and the underside flattens at contact.
function hindPaw(body: T.Group, s: number, fur: T.Material) {
  const hip = group(body, s * 0.317, 0.485);
  hip.rotation.order = "YXZ";
  hip.rotation.y = s * 0.064;
  const foot = new T.SphereGeometry(1, 72, 48);
  const p = foot.attributes.position;
  for (let j = 0; j < p.count; j++) {
    const x = p.getX(j),
      y = p.getY(j),
      z = p.getZ(j);
    const toe = Math.max(z, 0);
    const height =
      0.139 + 0.166 * y + 0.212 * Math.max(0, y) ** 2 - 0.016 * toe;
    p.setXYZ(
      j,
      x * (0.278 + 0.028 * toe - 0.075 * Math.max(0, y)),
      Math.max(0.009, height) - hip.position.y,
      0.081 +
        0.393 * z -
        0.047 * y -
        0.121 * Math.max(0, y) -
        0.183 * toe * Math.max(0, y),
    );
  }
  foot.computeVertexNormals();
  groom(shape(hip, foot, fur), 10900, 0.075, false, "bunnyCream");
  return hip;
}

function jacket(body: T.Group) {
  const shirt = group(body, 0, 0.14);
  shirt.scale.set(1.292, 1.436, 1.368);
  const lavender = 0xd8c5e6,
    binding = 0xe1cde9;
  function knit(color: number, cols: number, rows: number) {
    const mat = fabric(color, rows, cols);
    mat.map!.rotation = 0;
    mat.sheen = 0.59;
    mat.bumpScale = 0.002;
    mat.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <color_fragment>",
        `
        #include <color_fragment>
        vec2 cell=vMapUv*202.;
        float fiber=fract(sin(dot(floor(cell), vec2(12.9898,78.233)))*43758.5453);
        diffuseColor.rgb *= .81+.38*fiber;
      `,
      );
    };
    return mat;
  }
  const cloth = knit(lavender, 324, 71);
  const top = lathe(shirt, cloth, [
    [0, 0.366],
    [0.49, 0.372],
    [0.569, 0.431],
    [0.596, 0.492],
    [0.567, 0.62],
    [0.506, 0.855],
    [0.488, 1.041],
    [0.398, 1.141],
    [0, 1.17],
  ]);
  top.scale.z = 0.885;
  const p = top.geometry.attributes.position;
  const shading = [];
  for (let j = 0; j < p.count; j++) {
    const x = p.getX(j),
      y = p.getY(j),
      z = p.getZ(j),
      a = Math.atan2(x, z);
    const fold =
      1 +
      0.013 *
        Math.exp(-((y - 0.535) ** 2) / 0.025) *
        (Math.sin(13 * a + 6 * y) + 0.51 * Math.sin(18 * a - 8 * y));
    const ao =
      1 -
      0.38 * T.MathUtils.smoothstep(y, 0.806, 1.07) -
      0.28 * Math.pow(Math.abs(Math.sin(a)), 6) -
      0.072 * Math.exp(-((y - 0.451) ** 2) / 0.0013);
    shading.push(ao, ao, ao);
    p.setXYZ(j, x * fold, y, z * fold);
  }
  top.geometry.setAttribute("color", new T.Float32BufferAttribute(shading, 3));
  const torso = cloth.clone();
  torso.onBeforeCompile = cloth.onBeforeCompile;
  torso.vertexColors = true;
  top.material = torso;
  top.geometry.computeVertexNormals();
  lathe(shirt, knit(binding, 198, 10), [
    [0.47, 0.342],
    [0.555, 0.343],
    [0.576, 0.36],
    [0.578, 0.435],
    [0.558, 0.45],
    [0.492, 0.452],
  ]).scale.z = 0.89;

  // A padded kangaroo pocket follows the belly, including the slant openings.
  const pocket = new T.PlaneGeometry(1, 1, 32, 16);
  const q = pocket.attributes.position;
  const panel = (u: number, v: number): Point => {
    const x = u * (0.318 - 0.102 * v + 0.018 * Math.sin(v * Math.PI)),
      y = 0.448 + 0.211 * v;
    return [
      x,
      y,
      0.531 - 0.014 * v + 0.019 * Math.sin(Math.PI * v) - 0.811 * x * x,
    ];
  };
  for (let j = 0; j < q.count; j++)
    q.setXYZ(j, ...panel(q.getX(j) * 2, q.getY(j) + 0.5));
  pocket.computeVertexNormals();
  shape(shirt, pocket, knit(lavender, 49, 19));
  const welt = knit(binding, 30, 12);
  line(shirt, welt, 0.012, ...[-1, -0.5, 0, 0.5, 1].map((u) => panel(u, 1)));
  const cord = fabric(0xffe2bf, 58, 10);
  // The hood drapes from a rolled collar to a soft point on the back.
  // Its front stays shallow to leave the chin and the drawstrings clear.
  const hood = new T.PlaneGeometry(1, 1, 132, 48);
  const h = hood.attributes.position;
  const shadows: number[] = [];
  function fold(a: number, v: number): Point {
    const x = Math.sin(a),
      z = Math.cos(a);
    const back = Math.max(-z, 0);
    const front = Math.max(z, 0);
    const tip = (1 - Math.sqrt(0.042 + x * x)) * 1.25;
    const low =
      1.036 - 0.123 * front ** 5 - 0.228 * back ** 2 - 0.064 * tip * back;
    const high = 1.275 - 0.167 * front ** 4 + 0.032 * back;
    const gather = Math.sin(v * Math.PI);
    const roll = 0.039 * Math.exp(-(((v - 0.88) / 0.097) ** 2));
    const r =
      0.94 +
      0.095 * gather +
      0.036 * gather * back +
      roll +
      0.026 * Math.sin(12 * v + z * 4) * gather -
      0.213 * Math.exp(-((v / 0.136) ** 2)) -
      0.138 * Math.exp(-(((v - 1) / 0.047) ** 2));
    return [
      0.537 * r * x,
      low + v * (high - low),
      z * (0.477 + back * 0.053) * r,
    ];
  }
  for (let i = 0; i < h.count; i++) {
    const u = h.getX(i),
      v = h.getY(i) + 0.5;
    const a = u * Math.PI * 2;
    h.setXYZ(i, ...fold(a, v));
    const stitch =
      1 -
      0.294 * Math.exp(-(((v - 0.783) / 0.047) ** 2)) -
      0.26 * Math.exp(-((v / 0.153) ** 2)) -
      0.23 * Math.exp(-(((0.5 - Math.abs(u)) / 0.005) ** 2));
    shadows.push(stitch, stitch, stitch);
  }
  hood.setAttribute("color", new T.Float32BufferAttribute(shadows, 3));
  hood.computeVertexNormals();
  const cowl = knit(lavender, 303, 39);
  cowl.vertexColors = true;
  cowl.side = T.DoubleSide;
  shape(shirt, hood, cowl);
  for (const side of [-1, 1]) {
    line(
      shirt,
      welt,
      0.005,
      ...Array.from({ length: 19 }, (_, i) =>
        fold(Math.PI + side * 0.017, i / 18),
      ),
    );
  }
  for (const s of [-1, 1]) {
    line(
      shirt,
      welt,
      0.014,
      ...[0, 0.25, 0.5, 0.75, 1].map((v) => panel(s, v)),
    );
    line(
      shirt,
      cord,
      0.02,
      [s * 0.15, 1.047, 0.474],
      [s * 0.163, 0.969, 0.526],
      [s * 0.164, 0.887, 0.53],
      [s * 0.174, 0.8, 0.546],
    );
    const eyelet = shape(
      shirt,
      new T.TorusGeometry(0.027, 0.007, 8, 32),
      welt,
      s * 0.154,
      1.024,
      0.497,
    );
    eyelet.rotation.x = -0.43;
    ball(shirt, cord, s * 0.174, 0.8, 0.546, 0.033, 0.022, 0.032);
    const tassel = lathe(shirt, cord, [
      [0, -0.043],
      [0.038, -0.039],
      [0.024, -0.01],
      [0.015, 0],
      [0, 0],
    ]);
    tassel.position.set(s * 0.174, 0.79, 0.546);
    groom(tassel, 280, 0.013, false);
  }
  const badge = group(shirt, 0, 0.792, 0.505);
  badge.rotation.z = -0.55;
  const patch = lathe(badge, knit(0xff8836, 27, 13), [
    [0, -0.091],
    [0.025, -0.078],
    [0.054, 0.024],
    [0.037, 0.061],
    [0, 0.069],
  ]);
  patch.scale.z = 0.47;
  const leaf = knit(0x82a74b, 8, 8);
  for (const s of [-1, 0, 1])
    ball(badge, leaf, s * 0.021, 0.084, 0, 0.014, 0.037, 0.009).rotation.z =
      -s * 0.66;
  const emitter = group(badge, 0, 0, 0.048);
  emitter.name = "紅蘿蔔刺繡";
  const sleeve = knit(lavender, 93, 42),
    rib = knit(binding, 78, 10);
  function arm(s: number, fur: T.Material) {
    const arm = group(body, s * 0.543, 1.497, 0.097);
    arm.scale.set(1.143, 1.221, 1.439);
    lathe(arm, sleeve, [
      [0, -0.35],
      [0.171, -0.327],
      [0.213, -0.304],
      [0.235, -0.269],
      [0.237, -0.231],
      [0.222, -0.187],
      [0.187, 0.026],
      [0.121, 0.111],
      [0, 0.14],
    ]);
    lathe(arm, rib, [
      [0.094, -0.431],
      [0.168, -0.445],
      [0.191, -0.426],
      [0.188, -0.332],
      [0.164, -0.302],
      [0.15, -0.294],
    ]);
    groom(
      ball(arm, fur, 0, -0.524, 0.012, 0.141, 0.201, 0.146),
      6750,
      0.251,
      false,
      "bunnyCream",
    );
    return arm;
  }
  return { emitter, arm };
}

// The three playable save slots remain independent of the rescue guest.
export function ninjaBunny() {
  const root = new T.Group();
  root.name = "楓影忍兔";
  root.scale.setScalar(worldScale * 0.968);
  const pivot = group(root, 0, 1.21);
  const body = group(pivot, 0, -1.21);
  const head = group(body, 0, 2.399, 0.064);
  head.scale.set(0.814, 0.853, 0.713);
  const eyes = face(head);
  ribbon(head);
  const cream = coat(0xfef7f2, "bunnyCream");
  // A continuous cream bib fills the neckline when the head turns.
  groom(
    ball(body, cream, 0, 1.824, 0.131, 0.523, 0.413, 0.472),
    7600,
    0.105,
    false,
    "bunnyCream",
  );
  const { emitter, arm } = jacket(body);
  groom(
    ball(body, cream, 0, 0.523, 0.002, 0.706, 0.37, 0.633),
    14800,
    0.143,
    false,
    "bunnyCream",
  );
  const ears: T.Group[] = [],
    legs: T.Group[] = [],
    arms: T.Group[] = [];
  for (const side of [-1, 1]) {
    ears.push(longEar(head, side));
    arms.push(arm(side, cream));
    legs.push(hindPaw(body, side, cream));
  }
  groom(ball(body, cream, 0, 0.625, -0.715, 0.246), 12880, 0.275, false, "pom");
  function pose(
    t: number,
    air: number,
    crouch: number,
    cast: number,
    talk: boolean,
    bank = 0,
    gaze = 0,
  ) {
    const breath = 0.009 * Math.sin(t * 4);
    pivot.position.y = 1.215 + breath - 0.197 * crouch + 0.164 * air;
    pivot.rotation.set(
      0.57 * air + 0.24 * crouch,
      -0.19 * bank,
      -0.29 * bank + 0.075 * cast,
    );
    head.rotation.set(
      -0.016 +
        0.472 * gaze +
        0.15 * cast -
        0.41 * air +
        (talk ? 0.051 * Math.sin(t * 9) : 0),
      0.062 * Math.sin(t * 3) + 0.41 * bank,
      talk ? -0.042 : 0.02,
    );
    for (const [i, ear] of ears.entries()) {
      const s = i * 2 - 1;
      ear.rotation.z =
        -s * (0.023 + 0.038 * Math.sin(5 * t + i) + 0.27 * air) + 0.21 * bank;
      ear.rotation.x =
        -0.158 +
        0.265 * gaze -
        0.48 * air +
        0.11 * Math.sin(7 * t + i) * (0.29 + air) +
        0.17 * crouch;
      eyes[i].scale.y =
        1 - 0.956 * Math.max(0, Math.cos(t * 2.69 + 1.19)) ** 110;
      legs[i].rotation.x = (0.37 + s * 1.01) * air - 0.482 * crouch;
      legs[i].rotation.z = s * (0.16 * air + 0.17 * crouch);
      const wave = talk && i === 1;
      arms[i].rotation.set(
        wave
          ? -0.54
          : -0.287 + (i === 0 ? -1.39 * cast - 0.74 * air : 0.92 * air),
        0,
        wave
          ? 2.16 + 0.137 * Math.sin(t * 9)
          : s * (0.433 + 0.86 * air + 0.31 * crouch),
        wave ? "ZXY" : "XYZ",
      );
    }
  }
  return { root, pose, emitter };
}
