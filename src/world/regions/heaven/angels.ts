import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { glowAt } from "../../journeys/studio";
import { trail } from "./route";

const pi = Math.PI;
const angelScale = 0.7;

// Bake the stitched face, curls and tunic into one draw. The two wings
// stay separate so that they rotate at the shoulders, not at the feathers.
function sewingKit() {
  const pieces: T.BufferGeometry[] = [];
  function part(
    g: T.BufferGeometry,
    tint: number,
    x: number,
    y: number,
    z: number,
    roll = 0,
  ) {
    const c = new T.Color(tint);
    const rgb = new T.BufferAttribute(
      new Float32Array(3 * g.attributes.position.count),
      3,
    );
    for (let i = 0; i < rgb.count; i++) rgb.setXYZ(i, c.r, c.g, c.b);
    g.setAttribute("color", rgb);
    pieces.push(g.rotateZ(roll).translate(x, y, z));
  }
  function puff(
    tint: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    roll = 0,
  ) {
    part(new T.SphereGeometry(1, 16, 12).scale(w, h, d), tint, x, y, z, roll);
  }
  return { part, puff, finish: () => mergeGeometries(pieces) };
}

function cherub(hair: number, sash: number) {
  const { part, puff, finish } = sewingKit();
  const linen = 0xfffbec,
    skin = 0xffd1ad,
    eyes = 0x512d36;
  const ring = (r: number, wire: number) =>
    new T.TorusGeometry(r, wire, 8, 36).rotateX(pi / 2);
  part(
    new T.LatheGeometry(
      [
        [0.01, -0.55],
        [0.29, -0.555],
        [0.44, -0.51],
        [0.39, -0.38],
        [0.32, -0.12],
        [0.3, 0.04],
        [0.2, 0.15],
        [0, 0.15],
      ].map(([r, y]) => new T.Vector2(r, y)),
      32,
    ),
    linen,
    0,
    0,
    0,
  );
  part(ring(0.413, 0.026), 0xf4bd56, 0, -0.477, 0);
  part(ring(0.318, 0.043), sash, 0, -0.076, 0);
  puff(skin, 0, 0.45, 0, 0.515, 0.477, 0.474);
  puff(hair, 0, 0.566, -0.082, 0.555, 0.51, 0.514);
  for (let j = 0; j < 12; j++) {
    const a = (j * pi) / 6;
    puff(
      hair,
      0.445 * Math.sin(a),
      0.682 + 0.068 * Math.cos(3 * a),
      0.402 * Math.cos(a),
      0.162,
      0.188,
      0.143,
      a * 0.4,
    );
  }
  puff(hair, -0.1, 0.99, 0.08, 0.174, 0.15, 0.185, -0.7);
  puff(hair, 0.096, 1.042, 0.078, 0.148, 0.098, 0.139, 0.3);
  for (const side of [-1, 1]) {
    puff(skin, side * 0.482, 0.425, 0, 0.087, 0.112, 0.096);
    puff(hair, side * 0.475, 0.561, 0.137, 0.113, 0.15, 0.13);
    puff(eyes, side * 0.183, 0.456, 0.448, 0.042, 0.059, 0.028);
    puff(0xffffff, side * 0.183 - 0.012, 0.48, 0.473, 0.013, 0.014, 0.009);
    puff(0xf29280, side * 0.288, 0.35, 0.38, 0.076, 0.037, 0.028, -0.27 * side);
    puff(linen, side * 0.354, -0.028, 0.105, 0.134, 0.216, 0.14, side * 0.75);
    puff(skin, side * 0.21, -0.119, 0.306, 0.117, 0.114, 0.123);
    puff(0xffdb9c, side * 0.18, -0.573, -0.08, 0.114, 0.147, 0.17, 0.24 * side);
  }
  const smile = new T.QuadraticBezierCurve3(
    new T.Vector3(-0.077, 0.35, 0.465),
    new T.Vector3(0, 0.277, 0.451),
    new T.Vector3(0.077, 0.35, 0.465),
  );
  part(new T.TubeGeometry(smile, 12, 0.012, 6, false), eyes, 0, 0, 0);
  const starShape = new T.Shape();
  for (let i = 0; i < 10; i++) {
    const a = (i * pi) / 5,
      r = i % 2 ? 0.101 : 0.217;
    const x = r * Math.sin(a),
      y = r * Math.cos(a);
    if (i) starShape.lineTo(x, y);
    else starShape.moveTo(x, y);
  }
  const star = new T.ExtrudeGeometry(starShape, {
    depth: 0.046,
    bevelThickness: 0.022,
    bevelSize: 0.02,
    bevelSegments: 2,
  });
  // ExtrudeGeometry is unindexed. Use its own warm luminous finish.
  const doll = new T.Group();
  doll.name = "temple-angel";
  const body = new T.Mesh(
    finish(),
    new T.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.81,
      emissive: 0x371c0e,
      emissiveIntensity: 0.26,
    }),
  );
  const jewel = new T.Mesh(
    star,
    new T.MeshStandardMaterial({
      color: 0xffcb47,
      emissive: 0xffaa10,
      emissiveIntensity: 0.52,
    }),
  );
  jewel.position.set(0, -0.125, 0.365);
  const halo = new T.Mesh(
    ring(0.41, 0.039),
    new T.MeshStandardMaterial({
      color: 0xffce56,
      emissive: 0xffb617,
      emissiveIntensity: 0.71,
      roughness: 0.33,
    }),
  );
  halo.position.set(0, 1.31, 0);
  halo.rotation.x = 0.175;
  halo.name = "angel-halo";
  doll.add(body, jewel, halo);
  return doll;
}

function feathers() {
  const { puff, finish } = sewingKit();
  for (let i = 0; i < 5; i++) {
    puff(
      i % 2 ? 0xfffcf3 : 0xfff3de,
      0.59 - 0.064 * i,
      0.243 - 0.134 * i,
      -0.036 * i,
      0.64 - 0.069 * i,
      0.136,
      0.084,
      0.64 - 0.135 * i,
    );
  }
  puff(0xfffdf4, 0.31, 0.035, 0.08, 0.411, 0.211, 0.102, 0.5);
  puff(0xffefd3, 0.212, -0.089, 0.123, 0.3, 0.116, 0.077, 0.345);
  return finish();
}

function sparkles() {
  const geo = new T.BufferGeometry();
  const points = new T.BufferAttribute(new Float32Array(22 * 3), 3);
  geo.setAttribute("position", points);
  for (let i = 0; i < points.count; i++) {
    const a = i * 2.4;
    points.setXYZ(
      i,
      Math.sin(a) * (0.67 + 0.35 * Math.sin(i)),
      0.27 + 0.83 * Math.cos(a),
      i * 0.143,
    );
  }
  const mat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { time: { value: 0 } },
    vertexShader: `uniform float time; varying float flare;
      void main(){
        float seed=float(gl_VertexID)*2.39996;
        float age=fract(position.z+time*.63);
        vec3 p=vec3(position.xy, .21+.28*cos(seed+time));
        p.y+=.52*age;
        p.x-=age*1.76;
        p.z-=.44*(1.-smoothstep(.12,.52,abs(p.x)));
        vec4 eye=modelViewMatrix*vec4(p,1.);
        flare=sin(3.14159*age)*(.21+.79*pow(.5+.5*cos(5.7*time+seed),3.));
        gl_Position=projectionMatrix*eye;
        gl_PointSize=length(modelMatrix[0].xyz)*clamp((112.+217.*flare)*projectionMatrix[1][1]/max(1.,-eye.z),3.,72.);
      }`,
    fragmentShader: `varying float flare;
      void main(){
        vec2 q=abs(gl_PointCoord-.5)*2.;
        float r=length(q);
        float rays=exp(-min(q.x,q.y)*23.)*(1.-smoothstep(.05,.97,r));
        float power=1.9*rays+exp(-4.2*r)*.97;
        gl_FragColor=vec4(mix(vec3(1.,.51,.065),vec3(1.,.99,.83),smoothstep(.1,1.6,power)),clamp(power*flare,0.,1.));
        #include <colorspace_fragment>
      }`,
  });
  const dots = new T.Points(geo, mat);
  dots.name = "angel-sparkles";
  return dots;
}

export function flyingAngels(root: T.Group) {
  const flock = new T.Group();
  flock.name = "temple-choir";
  flock.position.set(0, trail.rise, -11);
  root.add(flock);
  const wingGeometry = feathers(),
    ivory = new T.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.84,
      emissive: 0x483b21,
    });
  const templates = [
    cherub(0xe69a41, 0x73b9cd),
    cherub(0x905033, 0xee989a),
    cherub(0xffcf77, 0xb8a6de),
  ];
  const angels = Array.from({ length: 6 }, (_, i) => {
    const doll = templates[i % 3].clone();
    doll.scale.setScalar(angelScale);
    const wings = [-1, 1].map((side) => {
      const wing = new T.Mesh(wingGeometry, ivory);
      wing.name = "angel-wing";
      wing.scale.x = side;
      wing.position.set(0.24 * side, 0.017, -0.183);
      doll.add(wing);
      return wing;
    });
    const crown = glowAt(doll, 0, 1.29, 0, 0xffc054, 1.51);
    const chest = glowAt(doll, 0, -0.116, 0.5, 0xffde87, 0.89);
    const dust = sparkles();
    doll.add(dust);
    flock.add(doll);
    return { doll, wings, crown, chest, dust };
  });
  return (t: number) => {
    angels.forEach(({ doll, wings, crown, chest, dust }, i) => {
      const high = i >= 4;
      const phase = high ? (i - 4) * pi + 0.67 : (i * pi) / 2;
      const a = phase + t * (high ? -0.258 : 0.21);
      const r = (high ? 8.9 : 10.48) + 0.58 * Math.sin(2 * a + t * 0.36);
      const flap = Math.sin(7.55 * t + 2.48 * i);
      const float = Math.sin(1.67 * t + 2.4 * i);
      const glitter = 0.5 + 0.5 * Math.cos(t * 3.26 + i * 1.96);
      doll.position.set(
        r * Math.sin(a),
        (high ? 10.48 : 4.22) +
          0.63 * Math.sin(a * 3) +
          0.29 * float +
          0.049 * flap,
        r * Math.cos(a),
      );
      doll.rotation.set(
        0.125 + 0.057 * float,
        a + (high ? -0.61 : 0.61) + 0.16 * float,
        0.105 * float,
        "YXZ",
      );
      for (const wing of wings) {
        wing.rotation.z = wing.scale.x * (0.07 + 0.42 * flap);
        wing.rotation.y =
          wing.scale.x * (0.28 + 0.32 * Math.cos(t * 7.55 + 2.48 * i));
      }
      chest.material.opacity = 0.63 + 0.33 * glitter;
      crown.material.opacity = 0.31 + 0.48 * glitter;
      dust.material.uniforms.time.value = t + i * 1.727;
    });
  };
}
