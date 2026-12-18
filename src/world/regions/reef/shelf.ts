import * as T from "three";
import { textures } from "../../../render/surfaces";
import { air, focus, weather } from "../../../render/weather";
import { above, reefRadius } from "../../geography/waterCoordinates";
import { inlet, reefWaterline, seafloor } from "./profile";
import { sequence } from "../../../core/sequence";

function sediment() {
  const mat = new T.MeshStandardMaterial({ roughness: 0.94 });
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, weather, {
      sandMap: { value: textures.beach },
      gravelMap: { value: textures.scree },
      rockMap: { value: textures.rock },
    });
    const v = "varying vec3 shelf;\n";
    s.vertexShader =
      v +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n shelf=position;",
      );
    s.fragmentShader =
      v +
      air +
      "uniform sampler2D sandMap,gravelMap,rockMap;\n" +
      s.fragmentShader.replace(
        "#include <color_fragment>",
        `
    #include <color_fragment>
    vec2 p=shelf.xz;
    float depth=${reefWaterline.toFixed(1)}-shelf.y;
    float shoal=1.-smoothstep(4.,24.,depth);
    vec3 normalBed=normalize(cross(dFdx(shelf),dFdy(shelf)));
    float patchiness=billow(p*.35);
    float rock=smoothstep(.62,.98,patchiness+1.45*(1.-abs(normalBed.y)));
    float crest=dot(p,vec2(8.,16.))+sin(p.x*1.43)+2.45*patchiness;
    float ripples=sin(crest+.44*sin(crest))*(1.-smoothstep(.65,2.7,fwidth(crest)));
    vec3 silt=texture2D(sandMap,p*.28).rgb*vec3(.68,.94,.93);
    vec3 gravel=texture2D(gravelMap,p*.61).rgb;
    vec3 basalt=texture2D(rockMap,(p+.27*shelf.y)*.19).rgb;
    vec3 bed=mix(silt,gravel,smoothstep(.36,.73,patchiness));
    vec2 flow=p*1.48+.54*sin(p.yx*1.27+seconds*.76)+.22*sin(p.xy*3.-seconds*.87);
    float light=abs(sin(flow.x)+cos(flow.y)+.42*sin(flow.x-flow.y+seconds*.34));
    bed=mix(bed*(1.+.065*ripples),basalt*.71,rock);
    diffuseColor.rgb=bed*mix(vec3(.36,.75,.92),vec3(.82,1.11,1.),shoal)*
       (.87+.25*patchiness+shoal*.67*exp(-light*9.));
   `,
      );
  };
  return mat;
}

// Sample the same metre grid as the swimmer nearby. Beyond the clear water
// progressively widen the cells, keeping detail independent of distance to town.
export function outerSeabed(scene: T.Scene) {
  const half = 88,
    side = half * 2;
  const geo = new T.PlaneGeometry(1, 1, side, side);
  const p = geo.attributes.position;
  const axis = Array.from({ length: side + 1 }, (_, i) => {
    const d = Math.abs(i - half);
    return Math.sign(i - half) * (d + Math.max(0, d - 48) ** 2 * 0.086);
  });
  const floor = new T.Mesh(geo, sediment());
  floor.name = "outer-seabed";
  floor.receiveShadow = true;
  scene.add(floor);
  const stones = new T.InstancedMesh(
    new T.DodecahedronGeometry(1, 0),
    new T.MeshStandardMaterial({ roughness: 0.91 }),
    2400,
  );
  stones.receiveShadow = true;
  scene.add(stones);
  const pebble = new T.Object3D();
  let east = Infinity,
    south = Infinity;
  function update() {
    const { x, z } = focus.value;
    if (Math.abs(east - x) < 12 && Math.abs(south - z) < 12) return;
    east = Math.round(x / 16) * 16;
    south = Math.round(z / 16) * 16;
    for (let j = 0, i = 0; j <= side; j++)
      for (let k = 0; k <= side; k++, i++) {
        const u = east + axis[k],
          v = south + axis[j];
        const r = Math.hypot(u, v + inlet);
        // Tuck the inner edge beneath the detailed palace and trench.
        const inset = 1 - T.MathUtils.smoothstep(r, reefRadius - 6, reefRadius);
        const h = r < reefRadius - 7 ? -23 : seafloor(u, v + inlet) - inset * 5;
        p.setXYZ(i, u, h - 0.035, v);
      }
    p.needsUpdate = true;
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
    let count = 0;
    for (let a = east - 48; a <= east + 48; a += 4)
      for (let b = south - 48; b <= south + 48; b += 4) {
        if (Math.hypot(a, b + inlet) < reefRadius + 5) continue;
        const rng = sequence(
          1 + (((a + 1600) * 524287 + (b + 1100) * 2063) % 2147483646),
        );
        const u = a + rng() * 4,
          v = b + rng() * 4;
        if (rng() > 0.24 + 0.12 * Math.cos(u * 0.26 + v * 0.32)) continue;
        const [sx, sz] = above(u, v);
        const tone = new T.Color(
          sz < -375 ? 0x91a8ac : sx < -270 ? 0x495758 : 0x8e8971,
        );
        for (let n = 0; n < 8 && count < stones.instanceMatrix.count; n++) {
          const tx = u + (rng() - 0.5) * 3,
            tz = v + (rng() - 0.5) * 3;
          const w = 0.045 + 0.53 * rng() ** 3;
          pebble.position.set(tx, seafloor(tx, tz + inlet) - 0.07, tz);
          pebble.rotation.set(
            (rng() - 0.5) * 0.55,
            rng() * 6.28,
            (rng() - 0.5) * 0.6,
          );
          pebble.scale.set(
            w,
            w * (0.24 + 0.36 * rng()),
            w * (0.41 + 0.56 * rng()),
          );
          pebble.updateMatrix();
          stones.setMatrixAt(count, pebble.matrix);
          stones.setColorAt(
            count++,
            tone.clone().multiplyScalar(0.41 + 0.76 * rng()),
          );
        }
      }
    stones.count = count;
    stones.instanceMatrix.needsUpdate = true;
    if (stones.instanceColor) stones.instanceColor.needsUpdate = true;
    stones.computeBoundingSphere();
  }
  return { floor, update };
}
