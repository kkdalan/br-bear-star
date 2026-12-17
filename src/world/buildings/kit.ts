import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

// A single instance buffer per mould in each house. Local frames let the same
// window, arch and trim pieces wrap around corners without extra draw calls.
const block = new RoundedBoxGeometry(1, 1, 1, 1, 0.042);
const peg = new T.LatheGeometry(
  [
    [0, -0.5],
    [0.92, -0.5],
    [1, -0.36],
    [1, 0.35],
    [0.89, 0.5],
    [0, 0.5],
  ].map(([r, y]) => new T.Vector2(r, y)),
  12,
);
const bead = new T.SphereGeometry(1, 12, 8);
const cone = new T.CylinderGeometry(0.28, 1, 1, 8, 1, false, Math.PI / 8);
const ring = new T.TorusGeometry(0.78, 0.22, 6, 20);
const half = new T.Shape();
half.absarc(0, 0, 1, 0, Math.PI, false);
half.closePath();
const fan = new T.ExtrudeGeometry(half, {
  depth: 1,
  bevelEnabled: false,
  curveSegments: 10,
});
fan.translate(0, 0, -0.5);
// Subtle edge darkening and a broad reflected sky highlight on polished plastic.
const plastic = new T.MeshStandardMaterial({
  roughness: 0.46,
  metalness: 0.025,
});
plastic.onBeforeCompile = (shader) => {
  shader.vertexShader =
    "varying float vContact;\n" +
    shader.vertexShader.replace(
      "#include <begin_vertex>",
      `
    #include <begin_vertex>
    vec3 local = (instanceMatrix * vec4(position,1.)).xyz;
    float ledge = 1.-smoothstep(0.,.50,max(0.,3.53-local.y));
    float shade = (1.-smoothstep(3.5,3.58,local.y))*ledge;
    vContact = (.71+.29*smoothstep(0.,.84,local.y)) * (1.-.23*shade);
    vContact *= .92 + .08*smoothstep(-.51,.26,position.y);
  `,
    );
  shader.fragmentShader =
    "varying float vContact;\n" +
    shader.fragmentShader.replace(
      "#include <opaque_fragment>",
      `
    vec3 direction = normalize(vViewPosition);
    vec3 reflected = inverseTransformDirection(reflect(-direction,normal),viewMatrix);
    float rim = pow(1.-saturate(dot(normal,direction)),3.);
    outgoingLight *= vContact * .935;
    outgoingLight += vec3(.12,.17,.22) * rim * smoothstep(-.42,.7,reflected.y);
    #include <opaque_fragment>
  `,
    );
};
const glass = new T.MeshStandardMaterial({
  emissive: 0xffa54b,
  emissiveIntensity: 0,
  roughness: 0.17,
  metalness: 0.12,
  vertexColors: true,
});
// Glints move with the camera. No reflection render pass or external texture.
glass.onBeforeCompile = (shader) => {
  shader.vertexShader =
    "varying vec2 vPane;\n" +
    shader.vertexShader.replace(
      "#include <begin_vertex>",
      `
    #include <begin_vertex>
    vPane = position.xy;
  `,
    );
  shader.fragmentShader =
    "varying vec2 vPane;\n" +
    shader.fragmentShader.replace(
      "#include <opaque_fragment>",
      `
    vec3 reflected = inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
    float u=vPane.x-.57*vPane.y+.19*(reflected.x+reflected.z);
    float stripe=1.-smoothstep(.045,.061,abs(u+.165));
    stripe+=.7*(1.-smoothstep(.01,.023,abs(u+.045)));
    float edge=smoothstep(.0,.095,.5-max(abs(vPane.x),abs(vPane.y)));
    outgoingLight = outgoingLight*(.69+.24*edge) + vec3(.09,.185,.22)*(.33+.67*edge)*
      (.45*stripe+.52*smoothstep(-.49,.012,reflected.y));
    #include <opaque_fragment>
  `,
    );
};
const pane = new T.BoxGeometry(1, 1, 1, 1, 4, 1);
const light = [];
for (let i = 0; i < pane.attributes.position.count; i++) {
  const t = pane.attributes.position.getY(i) + 0.5;
  const v = 0.29 + 0.71 * t;
  light.push(v * 0.82, v, v * (1.18 - 0.18 * t));
}
pane.setAttribute("color", new T.Float32BufferAttribute(light, 3));

// A separate mould keeps a whole set of lamps or stained-glass windows
// in one draw call, without a point light per window.
const warm = new T.MeshStandardMaterial({
  emissive: 0xffbd65,
  emissiveIntensity: 0,
});
const finishes = new WeakMap<T.BufferGeometry, T.Material>();
// Special finishes still batch identical pieces into a single draw call.
export function finishMould(geometry: T.BufferGeometry, material: T.Material) {
  finishes.set(geometry, material);
  return geometry;
}
const litMoulds = new WeakSet<T.BufferGeometry>();
export function litMould(geometry: T.BufferGeometry) {
  const copy = geometry.clone();
  litMoulds.add(copy);
  return copy;
}
export const lantern = litMould(peg);
// Reuse each lamp batch's transforms to draw small, depth-tested halos.
// Fade distant lamps into the fog and skip the glow pass entirely by day.
const haloPlane = new T.PlaneGeometry(1, 1);
const halo = new T.ShaderMaterial({
  uniforms: { strength: { value: 0 } },
  transparent: true,
  depthWrite: false,
  blending: T.AdditiveBlending,
  vertexShader: `
    varying vec2 offset;
    varying float fade;
    void main() {
      mat4 lamp = modelViewMatrix*instanceMatrix;
      vec4 centre=lamp[3];
      float radius=length(lamp[0].xyz);
      fade=1.-smoothstep(40.,138.,-centre.z);
      centre.xy+=position.xy*radius*10.;
      centre.z+=radius*1.12;
      gl_Position=projectionMatrix*centre;
      offset=position.xy*2.;
    }`,
  fragmentShader: `
    varying vec2 offset;
    varying float fade;
    uniform float strength;
    void main(){
      float d=max(0.,1.-length(offset));
      gl_FragColor=vec4(1.,.59,.17,d*d*d*fade*strength);
    }`,
});
export function setWindowLights(night: number) {
  glass.emissiveIntensity = T.MathUtils.smoothstep(night, 0.09, 0.81) * 0.7;
  warm.emissiveIntensity = T.MathUtils.smoothstep(night, 0.04, 0.62) * 1.18;
  halo.uniforms.strength.value = warm.emissiveIntensity * 0.71;
  halo.visible = night > 0.04;
}

type RecordPart = { matrix: T.Matrix4; color: number };
type Batches = Map<T.BufferGeometry, RecordPart[]>;
export const sides = [-1, 1];
export const milk = 0xfff2d8,
  porcelain = 0xfff9e9,
  brass = 0xe9aa42,
  iron = 0x263844,
  walnut = 0x58352d,
  ink = 0x263338,
  sill = 0xd8bb93;
export const pi = Math.PI;
export class Bricks {
  constructor(
    private batches: Batches = new Map(),
    private base = new T.Matrix4(),
  ) {}
  at(x: number, y: number, z: number, yaw = 0, roll = 0, pitch = 0) {
    const frame = new T.Matrix4()
      .makeRotationFromEuler(new T.Euler(pitch, yaw, roll, "YXZ"))
      .setPosition(x, y, z);
    return new Bricks(this.batches, frame.premultiply(this.base));
  }
  // Place moving pieces in the exact local frame of the surrounding bricks.
  mount(parent: T.Group) {
    const root = new T.Group();
    root.applyMatrix4(this.base);
    parent.add(root);
    return root;
  }
  stretch(x: number, y: number, z: number) {
    return new Bricks(
      this.batches,
      this.base.clone().scale(new T.Vector3(x, y, z)),
    );
  }
  part(
    geo: T.BufferGeometry,
    color: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
  ) {
    const matrix = new T.Matrix4()
      .makeScale(w, h, d)
      .setPosition(x, y, z)
      .premultiply(this.base);
    if (!this.batches.has(geo)) this.batches.set(geo, []);
    this.batches.get(geo)!.push({ matrix, color });
  }
  box(
    c: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
  ) {
    this.part(block, c, x, y, z, w, h, d);
  }
  post(
    c: number,
    x: number,
    y: number,
    z: number,
    r: number,
    h: number,
    depth = r,
  ) {
    this.part(peg, c, x, y, z, r, h, depth);
  }
  stud(c: number, x: number, y: number, z: number, r = 0.084, h = 0.066) {
    this.post(c, x, y + h * 0.36, z, r, h);
  }
  disc(c: number, x: number, y: number, z: number, r: number, d: number) {
    this.at(x, y, z, 0, 0, pi / 2).post(c, 0, 0, 0, r, d);
  }
  dome(c: number, x: number, y: number, z: number, w: number, h = w, d = w) {
    this.part(bead, c, x, y, z, w, h, d);
  }
  spire(c: number, x: number, y: number, z: number, r: number, h: number) {
    this.part(cone, c, x, y, z, r, h, r);
  }
  hoop(c: number, x: number, y: number, z: number, r: number) {
    this.part(ring, c, x, y, z, r, r, r);
  }
  fan(c: number, x: number, y: number, z: number, r: number, d: number) {
    this.part(fan, c, x, y, z, r, r, d);
  }
  glass(
    c: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d = 0.04,
  ) {
    this.part(pane, c, x, y, z, w, h, d);
  }
  finish(parent: T.Group) {
    const color = new T.Color();
    for (const [geo, items] of this.batches) {
      const mesh = new T.InstancedMesh(
        geo,
        finishes.get(geo) ??
          (geo === pane ? glass : litMoulds.has(geo) ? warm : plastic),
        items.length,
      );
      mesh.name =
        geo === pane
          ? "glazing"
          : geo === block
            ? "bricks"
            : geo === peg
              ? "round-bricks"
              : "ornaments";
      items.forEach(({ matrix, color: c }, i) => {
        mesh.setMatrixAt(i, matrix);
        mesh.setColorAt(i, color.setHex(c));
      });
      mesh.castShadow = geo !== pane;
      mesh.receiveShadow = true;
      parent.add(mesh);
      if (geo === lantern) {
        const glow = new T.InstancedMesh(haloPlane, halo, items.length);
        glow.instanceMatrix = mesh.instanceMatrix;
        glow.raycast = () => {};
        parent.add(glow);
      }
    }
    this.batches.clear();
  }
}
