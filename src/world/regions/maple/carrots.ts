import * as T from "three";
import { ball, group, lathe, shape } from "../../../core/shapes";
import { audio } from "../../../audio/gameAudio";
import type { swarm } from "./swarm";

const V = T.Vector3;
function carrot() {
  const root = new T.Group();
  root.name = "紅蘿蔔炸彈";
  const skin = new T.MeshStandardMaterial({
    color: 0xff7715,
    emissive: 0xb33200,
    roughness: 0.52,
  });
  // Fine rings around the root stay attached while the missile spins.
  skin.onBeforeCompile = (shader) => {
    shader.vertexShader =
      "varying vec3 rind;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nrind=position;",
      );
    shader.fragmentShader =
      "varying vec3 rind;\n" +
      shader.fragmentShader.replace(
        "#include <emissivemap_fragment>",
        `
    #include <emissivemap_fragment>
    float a=atan(rind.z,rind.x);
    float ribs=sin(174.*rind.y+1.34*sin(5.*a+rind.y*12.)+.31*sin(13.*a));
    float speckle=fract(sin(dot(floor(rind*231.),vec3(11.,71.,41.)))*13561.24);
    float skinTone=.87+.14*speckle+.085*ribs-.11*smoothstep(.76,1.,ribs);
    vec3 orange=mix(vec3(1.29,1.52,1.),vec3(.8,.57,.37),smoothstep(-.51,.38,rind.y));
    diffuseColor.rgb*=skinTone*orange;
    totalEmissiveRadiance*=skinTone*orange;
    `,
      );
  };
  lathe(root, skin, [
    [0, -tipLength],
    [0.042, -0.49],
    [0.14, -0.11],
    [0.198, 0.21],
    [0.178, 0.34],
    [0.11, 0.398],
    [0, 0.39],
  ]);
  const line = new T.MeshStandardMaterial({
    color: 0xc2490c,
    emissive: 0x492000,
  });
  for (let i = 0; i < 6; i++) {
    const ring = shape(
      root,
      new T.TorusGeometry(
        [0.08, 0.111, 0.141, 0.166, 0.188, 0.199][i],
        0.007,
        5,
        18,
        1.7,
      ),
      line,
      0,
      i * 0.116 - 0.332,
      0,
    );
    ring.rotation.set(Math.PI / 2, 0.072, i * 3.73);
  }
  for (let i = -2; i <= 2; i++) {
    const leaf = ball(
      root,
      new T.MeshStandardMaterial({
        color: i % 2 ? 0x75bc25 : 0x3e9c31,
        emissive: 0x356a09,
      }),
      i * 0.069,
      0.519 - 0.019 * Math.abs(i),
      0,
      0.059,
      0.203,
      0.053,
    );
    leaf.rotation.z = -i * 0.36;
    leaf.rotation.x = i * 0.19;
  }
  return root;
}

// Launch and impact times use the slowed action clock, shared by the whole cast.
const launches = [
  [0.24, 1, 0],
  [0.35, 1.14, 9],
  [2.24, 3, 7],
  [2.36, 3.12, 8],
  [5.5, 6.13, 6],
  [6.32, 6.84, 5],
  [7.59, 8.18, 3],
  [8.64, 9.16, 1],
  [9.45, 10.07, 2],
  [11.04, 11.58, 4],
];
const tipLength = 0.56,
  shellDepth = 0.3;
const nose = new V(0, -1, 0);
export function carrotVolley(arena: T.Group, emitter: T.Object3D) {
  const model = carrot();
  const shots = launches.map(([start, end, target], i) => {
    const root = model.clone();
    arena.add(root);
    root.userData.target = target;
    // A tapered tube stays readable when the camera sees the arc edge-on.
    const slices = 12,
      sides = 6;
    const tail = new T.Mesh(
      new T.CylinderGeometry(1, 0, 1, sides, slices, true),
      new T.MeshBasicMaterial({
        transparent: true,
        color: 0xffb546,
        opacity: i < 4 ? 0.61 : 0.91,
        blending: T.AdditiveBlending,
        depthWrite: false,
      }),
    );
    tail.frustumCulled = false;
    arena.add(tail);
    const from = new V(),
      to = new V(),
      strike = new V();
    const p = new V(),
      axis = new V(),
      side = new V(),
      up = new V();
    // Fade the bend before contact so the final tangent is aimed at the shell.
    function path(u: number) {
      const arc = 6.75 * u * (1 - u) ** 2;
      p.lerpVectors(from, strike, u);
      p.y += arc * (i < 4 ? 1.66 : 0.95 * T.MathUtils.smoothstep(u, 0, 0.31));
      return p.addScaledVector(side, arc * (i % 2 ? -1.72 : 1.43));
    }
    // Burst out, bend across the frame, then drive the tip into the shell.
    // The opening close-ups already have their own slow-motion ramp.
    function progress(f: number) {
      return i < 4 ? f : f + f * (1 - f) * (0.78 - 1.97 * f);
    }
    function fly(phase: number) {
      const u = progress(phase);
      axis.subVectors(to, from).normalize();
      side.set(-axis.z, 0, axis.x).normalize();
      up.crossVectors(axis, side);
      // Root is the pivot, 56 cm behind the tip. Contact is on the near side of the shell.
      strike.copy(to).addScaledVector(axis, -tipLength - shellDepth);
      root.position.copy(path(u));
      root.scale.setScalar(0.08 + 0.92 * T.MathUtils.smoothstep(u, 0, 0.124));
      axis.subVectors(to, root.position).normalize();
      root.quaternion.setFromUnitVectors(nose, axis);
      root.rotateY((i % 2 ? -1 : 1) * u * 4 * Math.PI);
      const points = tail.geometry.attributes.position;
      for (let j = 0; j <= slices; j++) {
        const f = j / slices;
        const age = Math.max(0, phase - f * (i < 4 ? 0.17 : 0.325));
        const v = path(progress(age));
        const w = (i < 4 ? 0.042 : 0.081) * (1 - f) * root.scale.x;
        for (let k = 0; k <= sides; k++) {
          const angle = (k * 2 * Math.PI) / sides;
          const a = w * Math.cos(angle),
            b = w * Math.sin(angle);
          points.setXYZ(
            j * (sides + 1) + k,
            v.x + a * side.x + b * up.x,
            v.y + b * up.y,
            v.z + a * side.z + b * up.z,
          );
        }
      }
      points.needsUpdate = true;
    }
    return { root, tail, start, end, target, from, to, fly };
  });
  const flash = new T.PointLight(0xffae49, 0, 0.84);
  arena.add(flash);
  const flare = new T.PointLight(0xff9438, 0, 8);
  arena.add(flare);
  const fire = new T.InstancedMesh(
    new T.DodecahedronGeometry(1, 1),
    new T.MeshBasicMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
    150,
  );
  const dust = new T.InstancedMesh(
    new T.DodecahedronGeometry(1, 1),
    new T.MeshLambertMaterial({
      transparent: true,
      opacity: 0.58,
      depthWrite: false,
    }),
    60,
  );
  for (const mesh of [fire, dust]) {
    // Soften the edges of the hot core and rising soot. Use local noise so
    // successive puffs change shape as they rotate, including from above.
    mesh.material.onBeforeCompile = (shader) => {
      shader.vertexShader =
        "varying vec3 pellet; varying vec3 eyeDir;\n" +
        shader.vertexShader.replace(
          "#include <begin_vertex>",
          "#include <begin_vertex>\npellet=position; eyeDir=(modelViewMatrix*instanceMatrix*vec4(position,1.)).xyz;",
        );
      shader.fragmentShader =
        "varying vec3 pellet; varying vec3 eyeDir;\n" +
        shader.fragmentShader.replace(
          "#include <opaque_fragment>",
          `
        float noise=sin(7.*pellet.x+3.*sin(4.*pellet.y))+cos(pellet.z*9.+4.*pellet.y);
        vec3 n=normalize(cross(dFdx(eyeDir),dFdy(eyeDir)));
        diffuseColor.a*=clamp(.43+noise*.21,0.,1.)*smoothstep(.08,.76,abs(dot(n,normalize(eyeDir))));
        #include <opaque_fragment>`,
        );
    };
    mesh.frustumCulled = false;
    arena.add(mesh);
  }
  const o = new T.Object3D(),
    color = new T.Color();
  function particle(mesh: T.InstancedMesh, c: number) {
    o.updateMatrix();
    mesh.setMatrixAt(mesh.count, o.matrix);
    mesh.setColorAt(mesh.count++, color.setHex(c));
  }
  function blast(at: T.Vector3, t: number) {
    if (t < 0.29 && flare.intensity < 46 * (1 - t / 0.29)) {
      flare.position.copy(at);
      flare.position.y += 0.51;
      flare.intensity = 46 * (1 - t / 0.29);
    }
    for (let j = 0; j < 37; j++) {
      const smoke = j >= 28,
        ember = j >= 7 && !smoke;
      const k = t / (smoke ? 1.02 : ember ? 0.61 : 0.35);
      if (k >= 1) continue;
      const angle = j * 2.4,
        r = (ember ? 1.5 + (j % 6) * 0.18 : smoke ? 1.15 : 0.62) * Math.sqrt(k);
      o.position.copy(at);
      o.position.x += Math.sin(angle) * r;
      o.position.z += Math.cos(angle) * r;
      o.position.y += smoke
        ? k * (0.8 + (j % 4) * 0.21)
        : ember
          ? t * (3.7 + (j % 6)) - 11 * t * t
          : Math.sin(k * Math.PI) * 0.11 * (j % 4);
      o.rotation.set(j * 6 + k, angle, angle + k * 4);
      const size = ember
        ? 0.036 * (1 - k)
        : Math.sin(Math.sqrt(k) * Math.PI) * (smoke ? 0.55 : 0.82);
      o.scale.set(size, ember ? size * 6 : size, size);
      particle(
        smoke ? dust : fire,
        smoke ? 0x80626a : k < 0.31 ? 0xffaf43 : k < 0.68 ? 0xff791b : 0xff3907,
      );
    }
  }
  function tick(
    t: number,
    dt: number,
    crowd: ReturnType<typeof swarm>["crowd"],
  ) {
    fire.count = dust.count = flare.intensity = 0;
    flash.intensity = 0;
    for (const { root, tail, from, to, start, end, target, fly } of shots) {
      root.visible = tail.visible = false;
      if (t < start || t > end + 1.09) continue;
      const bug = crowd[target];
      if (t - dt < start) {
        // The effect pool lives inside a translated courtyard. Snapshot the
        // moving embroidery in pool space once, never drag a fired shot along.
        arena.worldToLocal(emitter.getWorldPosition(from));
        audio.swing(0, 2);
      }
      if (bug.retreat < 0) {
        if (t - start < 0.147) {
          arena.worldToLocal(emitter.getWorldPosition(flash.position));
          flash.intensity = 0.148 * Math.sin((Math.PI * (t - start)) / 0.147);
        }
        to.copy(bug.root.position);
        to.y += 0.59;
        fly(Math.min(1, (t - start) / (end - start)));
        if (t < end) {
          root.visible = tail.visible = true;
          continue;
        }
        bug.retreat = t;
        to.lerp(root.position, shellDepth / (tipLength + shellDepth));
        audio.shotHit("rocket");
      }
      blast(to, t - bug.retreat);
    }
    for (const mesh of [fire, dust]) {
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }
  }
  return {
    tick,
    shots,
    cast: (t: number) =>
      launches.reduce(
        (best, [start]) =>
          Math.max(best, Math.max(0, 1 - Math.abs(t - start) * 5)),
        0,
      ),
  };
}
