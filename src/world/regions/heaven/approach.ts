import * as T from "three";
import type { SkyUniforms } from "../../../environment/lighting";
import { air, focus, weather } from "../../../render/weather";
import { elevation } from "../../archipelago/regions";
import { sequence } from "../../archipelago/sites";
import { pines } from "../pines";
import { bankHeight, bankX, trail } from "./route";

const { smoothstep } = T.MathUtils;

// Valley mist lingers all day. The rising bank fades in at dawn across the
// archipelago, independently of camera distance.
export function cloudApproach(
  scene: T.Scene,
  hits: T.Mesh[],
  light: SkyUniforms,
) {
  const root = new T.Group();
  root.name = "gate-pines";
  root.position.set(pines.x, 0, pines.z);
  scene.add(root);
  const rand = sequence(835);
  const terrain = (x: number, z: number) => elevation(pines, x, z);
  const altitude = (x: number, z: number) => bankHeight(z, terrain(x, z));
  const reveal = { value: 0 };
  const uniforms = {
    reveal,
    ...weather,
    focus,
    night: light.darkness,
    haze: light.horizonColor,
    horizon: { value: trail.horizon },
  };

  // Thin, undulating sheet between the rolls of vapour. Fade in over the
  // terrain, then fade out over the last 100 m before the mesh ends.
  function surface(pick: boolean) {
    const length = pick ? trail.approachRun + 24 : trail.horizon;
    const geo = new T.PlaneGeometry(
      2,
      1,
      pick ? 6 : 24,
      Math.ceil(length * 2.5),
    );
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const s = p.getX(i),
        d = (p.getY(i) + 0.5) * (length + (pick ? 0 : 5)) - (pick ? 0 : 5);
      const z = trail.approachStart - d;
      const width = pick
        ? trail.halfWidth
        : 3.23 +
          0.21 * Math.sin(1.53 * d) +
          0.25 * Math.cos(0.68 * d) +
          0.032 * Math.max(0, d - trail.approachRun);
      const x = bankX(z) + s * width;
      const y =
        altitude(x, z) +
        (pick
          ? 0.03
          : 0.105 -
            0.145 * smoothstep(d, 0, 5) -
            0.66 * s ** 6 * smoothstep(d, 1, 6));
      p.setXYZ(i, x, y, z);
      geo.attributes.uv.setXY(i, s, d);
    }
    return geo;
  }
  const hit = new T.Mesh(
    surface(true),
    new T.MeshBasicMaterial({ visible: false, side: T.DoubleSide }),
  );
  hit.name = "cloud-bank-hit";
  hits.push(hit);
  root.add(hit);
  const mat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    uniforms,
    vertexShader: `varying vec2 st; varying vec3 wp;
    void main(){
      st=uv;
      wp=(modelMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    }`,
    fragmentShader:
      air +
      `
    varying vec2 st;varying vec3 wp;uniform vec3 focus,haze; uniform float night,horizon,reveal;
    void main(){
      float d=st.y;
      vec2 q=wp.xz*vec2(.49,.73)-seconds*vec2(.12,.048);
      float m=billow(q+vec2(0.,1.2*eddy(.8*q)));
      float border=abs(st.x)+.42*(m-.47);
      float opacity=(1.-smoothstep(.48,.99,border)) * smoothstep(-3.7,5.7,d+5.2*(m-.52));
      opacity*=1.-smoothstep(horizon-123.,horizon-4.,d);
      float curl=.5+.5*sin(4.5*d+5.6*m+st.x*st.x*1.16-seconds*.29);
      float sun=smoothstep(.04,.88,.74*m+.26*curl+.085*(1.-border));
      vec3 colour=mix(vec3(.36,.54,.79),vec3(1.19,1.088,.97),sun);
      colour*=mix(vec3(1.),vec3(.25,.36,.62),night);
      colour=mix(colour,haze,.58*smoothstep(horizon-162.,horizon-14.,d));
      colour*=.98-.35*(1.-smoothstep(.1,1.27,length(focus-wp)));
      gl_FragColor=vec4(colour,opacity * reveal);
      #include <colorspace_fragment>
    }`,
  });
  const path = new T.Mesh(surface(false), mat);
  path.name = "cloud-bank";
  path.renderOrder = 2;
  root.add(path);

  // Each wisp of mist is a camera-facing slice with its own wind phase,
  // thickness and edge noise. Depth testing keeps the foreground readable.
  const cards: number[][] = [];
  const add = (
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    density: number,
    wind: number,
  ) => {
    cards.push([x, y, z, w, h, density, wind, rand() * 413]);
  };
  for (
    let d = -1;
    d < trail.horizon;
    d += 0.62 + 0.013 * Math.max(0, d - trail.approachRun)
  ) {
    const z = trail.approachStart - d,
      x = bankX(z),
      y = altitude(x, z);
    const swell = 1 + 0.025 * Math.max(0, d - trail.approachRun);
    const strength =
      smoothstep(d, -2, 5) *
      (1 - smoothstep(d, trail.approachRun + 12, trail.horizon - 9));
    for (const side of [-1, 1]) {
      const sideX = x + side * (1.65 + rand() * 1.1) * Math.sqrt(swell);
      const breadth = (2.25 + rand() * 2.37) * swell;
      add(
        sideX,
        y - (0.42 + 0.59 * rand()) * swell,
        z + 0.3 * rand(),
        breadth,
        breadth * (0.51 + rand() * 0.31),
        0.86 * strength,
        0.19 * swell,
      );
    }
    add(
      x,
      y - 1.13 * swell,
      z,
      5.1 * swell,
      2.35 * swell,
      0.93 * strength,
      0.17 * swell,
    );
    if (d > 31 && rand() < 0.45) {
      const radius = (2.1 + rand() * 1.8) * swell;
      add(
        x + (rand() - 0.5) * radius * 1.64,
        y - 0.52 * radius,
        z,
        radius * 2.8,
        radius * 1.26,
        0.83 * strength,
        0.42 * swell,
      );
    }
  }
  // The first loose wisps brush the grass well before the solid footing.
  const groundStart = cards.length;
  for (let i = 0; i < 92; i++) {
    const z = trail.approachStart + 7.9 - rand() * 17;
    const x = bankX(z) + (i % 2 ? -1 : 1) * (0.46 + rand() * 6.8);
    const edge = smoothstep(trail.approachStart + 8 - z, 0, 6);
    add(
      x,
      terrain(x, z) + 0.15 + rand() * 1.22,
      z,
      3.5 + rand() * 5.7,
      1.03 + rand() * 1.86,
      edge * (0.095 + rand() * 0.17),
      0.78 + rand() * 1.24,
    );
  }
  // Ground mist is the first draw range, so there is no sky overdraw by day.
  const groundCount = cards.length - groundStart;
  cards.unshift(...cards.splice(groundStart));
  const quads = new T.PlaneGeometry(1, 1);
  const slices = new T.InstancedBufferAttribute(
    new Float32Array(cards.length * 3),
    3,
  );
  quads.setAttribute("wisp", slices);
  const mist = new T.InstancedMesh(
    quads,
    new T.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      vertexShader: `
      attribute vec3 wisp;
      varying vec2 st;
      uniform float seconds,reveal;
      varying float seed,alpha;
      uniform vec3 focus;
      void main(){
        st=2.*position.xy;
        seed=wisp.z;
        vec4 centre=modelMatrix*instanceMatrix[3];
        centre.x+=wisp.y*sin(seconds*.31+seed);
        centre.y+=.13*wisp.y*cos(seconds*.49+seed*.68);
        vec4 eye=viewMatrix*centre;
        alpha=wisp.x*smoothstep(.7,3.6,-eye.z);
        if(gl_InstanceID>=${groundCount})alpha*=reveal;
        // Keep the nearest wisps behind the walker rather than covering the face.
        vec4 walker=viewMatrix*vec4(focus,1.);
        alpha*=mix(.07,1.,smoothstep(-.25,1.6,walker.z-eye.z));
        eye.xy+=position.xy*vec2(instanceMatrix[0][0],instanceMatrix[1][1]);
        gl_Position=projectionMatrix*eye;
      }`,
      fragmentShader:
        air +
        `
      varying vec2 st; varying float seed,alpha;uniform float night;
      void main(){
        float radius=length(st);
        if(radius>=1.||alpha<.003) discard;
        vec2 q=st*vec2(2.13,1.56)+seed-vec2(.15,.049)*seconds;
        float m=billow(q+.48*sin(q.yx*.8+seconds*.27));
        float depth=(1.-smoothstep(.13,1.03,radius+.66*(.48-m)))*(1.-smoothstep(.71,1.,radius));
        float glow=smoothstep(.03,.91,m+.38*st.y-.16*st.x);
        vec3 rgb=mix(vec3(.37,.53,.78),vec3(1.19,1.095,.99),glow);
        rgb+=vec3(.17,.13,.08)*smoothstep(.44,.93,radius);
        rgb*=mix(vec3(1.),vec3(.25,.36,.62),night);
        gl_FragColor=vec4(rgb,alpha*depth);
        #include <colorspace_fragment>
      }`,
    }),
    cards.length,
  );
  const matrix = new T.Matrix4();
  cards.forEach(([x, y, z, w, h, density, wind, seed], i) => {
    mist.setMatrixAt(i, matrix.makeScale(w, h, 1).setPosition(x, y, z));
    slices.setXYZ(i, density, wind, seed);
  });
  mist.name = "pine-valley-mist";
  mist.renderOrder = 1;
  root.add(mist);
  let previous: number | undefined;
  return (t: number, open: boolean) => {
    const dt = previous === undefined ? 1 : Math.max(0, t - previous);
    previous = t;
    reveal.value = T.MathUtils.clamp(reveal.value + (open ? dt : -dt), 0, 1);
    path.visible = reveal.value > 0;
    mist.count = path.visible ? cards.length : groundCount;
    // Three's raycaster ignores visibility. Exclude the closed path from
    // the default ray layer even while its last wisps are fading.
    hit.visible = open;
    hit.layers.set(open ? 0 : 1);
  };
}
