import * as T from "three";
import { weather, air, paws } from "../../../render/weather";
import { textures } from "../../../render/surfaces";
import { mistMaterial } from "../../../render/vapour";

// The lava is part of the same continuous surface as the cooling crust.
export function magma(pool = false) {
  const mat = new T.MeshStandardMaterial({
    roughness: 0.95,
    side: T.DoubleSide,
  });
  mat.customProgramCacheKey = () => "lava-" + pool;
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, weather, { stoneMap: { value: textures.rock } });
    const field = "varying vec3 ridge;\n";
    s.vertexShader =
      field +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        `
      #include <begin_vertex>
      ridge=position;
    `,
      );
    s.fragmentShader =
      field +
      air +
      "uniform sampler2D stoneMap;\n" +
      s.fragmentShader.replace(
        "#include <color_fragment>",
        `
      #include <color_fragment>
      vec2 p=ridge.xz;
      float h=ridge.y;
      float a=atan(p.x,p.y);
      float r=length(p);
      vec2 rockUV=vec2(ridge.x+.41*ridge.z,h+.52*ridge.z);
      vec3 cliff=texture2D(stoneMap,rockUV*.278).rgb;
      float strata=billow(rockUV*1.46);
      float fractures=billow(rockUV*3.47+strata*.3);
      float flowTime=seconds*.78;
      vec2 stream=vec2(a*7.8,h+flowTime);
      float molten;
      ${
        pool
          ? `
        stream=p*.97+vec2(flowTime*.29,flowTime*.14);
        molten=.8+.32*strata;
      `
          : `
        float bend=sin(h*.96+3.*a)*.28+.38*sin(h*.41+a*5.);
        float valley=abs(sin(a*4.5+.39*sin(a*3.)+bend));
        float bed=smoothstep(.65,1.4,r-1.35);
        molten=1.-smoothstep(.09,.338,valley+(strata-.46)*.45);
        molten=max(molten,(1.-bed)*smoothstep(13.3,15.4,h));
        molten+=.61*(1.-smoothstep(.002,.033,abs(fractures-.52)))*smoothstep(.36,.72,strata);
      `
      }
      float run=billow(stream*vec2(2.3,1.44)+fractures*.54);
      float glow=clamp(molten*(.27+1.1*run+.29*fractures),0.,1.);
      vec3 coal=cliff*vec3(.47,.45,.46)*(.26+1.16*strata);
      diffuseColor.rgb=coal*max(.13,1.-glow);
      vec3 ember=mix(vec3(.17,.003,.0003),vec3(1.97,.134,.002),smoothstep(.06,.54,glow));
      ember=mix(ember,vec3(3.,1.33,.117),smoothstep(.51,.99,glow));
      totalEmissiveRadiance+=ember*smoothstep(.008,.38,glow);
    `,
      );
  };
  return mat;
}
export function mountain() {
  const g = new T.PlaneGeometry(1, 1, 212, 98);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const a = (pos.getX(i) + 0.5) * Math.PI * 2;
    const v = pos.getY(i) + 0.5,
      t = Math.min(1, v / 0.877);
    const rib =
      Math.cos(9 * a + 1.31 * t) +
      0.44 * Math.sin(19 * a - 5 * t) +
      0.31 * Math.sin(47 * a + 18 * t);
    const dune = 0.77 * Math.cos(4 * a) * Math.sin(2.79 * t);
    const h =
      0.26 * Math.sin(a * 13 + 6 * t) +
      0.48 * Math.sin(7 * a + 12 * t) +
      0.133 * Math.sin(a * 33 - 36 * t);
    const crater = Math.max(0, (v - 0.877) / 0.123);
    const r =
      (12.12 - 9.54 * Math.pow(t, 0.72) + (0.79 - 0.55 * t) * rib + dune) *
      (1 - crater);
    const y =
      -0.79 +
      t * 16.92 +
      (h + 0.57 * rib) * Math.min(1, t * 9) * (1 - crater) -
      0.89 * crater;
    pos.setXYZ(i, r * Math.sin(a), y, r * Math.cos(a));
  }
  g.computeVertexNormals();
  const hill = new T.Mesh(g, magma());
  hill.castShadow = hill.receiveShadow = true;
  return hill;
}

export function smoke(root: T.Group, rand: () => number) {
  const cloud = new T.InstancedMesh(
    new T.PlaneGeometry(),
    mistMaterial(true),
    56,
  );
  root.add(cloud);
  cloud.frustumCulled = false;
  const o = new T.Object3D();
  const seeds = Array.from({ length: cloud.count }, () => [
    rand(),
    rand() * 6.283,
    rand(),
  ]);
  return (t: number) => {
    seeds.forEach(([f, a, s], i) => {
      const u = (t * 0.068 + f) % 1;
      const w = (0.9 + u * 5.6) * (0.58 + s) * Math.min(1, 12 * u, 5 * (1 - u));
      o.position.set(
        Math.sin(a + u * 3.4) * (1.6 + u * 2) + u * u * 8,
        15.65 + 15 * u,
        Math.cos(a + u * 2.3) * (1.48 + u * 2.9),
      );
      o.scale.set(w * 2.4, w * 1.82, 1);
      o.updateMatrix();
      cloud.setMatrixAt(i, o.matrix);
    });
    cloud.instanceMatrix.needsUpdate = true;
  };
}
export type Flame = [number, number, number, number, number];
export function ignite(root: T.Group, fires: Flame[]) {
  const m = new T.ShaderMaterial({
    uniforms: { ...weather, paws },
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    vertexShader: `
    uniform float seconds;uniform vec3 paws[3];
    varying vec2 st;varying float seed,cover;
    void main(){
      vec3 center=(modelMatrix*instanceMatrix[3]).xyz;
      seed=dot(center,vec3(.921,.37,.74));
      st=uv;
      vec2 wh=vec2(instanceMatrix[0].x,instanceMatrix[1].y);
      vec3 across=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]));
      float t=seconds*3.2+seed;
      vec3 p=center+across*wh.x*(position.x+.09*uv.y*uv.y*sin(t+uv.y*4.));
      p.y+=wh.y*uv.y*(.9+.098*sin(t*2.1)+.072*cos(t*3.6));
      cover=1.-smoothstep(108.,225.,distance(center,cameraPosition));
      for(int i=0;i<3;i++){
        cover*=smoothstep(.63,1.78,distance(center,paws[i]));
      }
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,
    fragmentShader:
      air +
      `varying vec2 st;varying float seed,cover;
    void main(){
      float y=st.y;
      vec2 q=vec2(st.x*4.81+seed,st.y*3.9-seconds*2.2+seed);
      float wave=billow(q+vec2(.9*billow(q*.57+seconds*.3),0.));
      float tip=st.x-.5+(wave-.5)*(.13+.65*y);
      float taper=1.-y-.31*pow(y,2.);
      float heat=taper-2.52*abs(tip)+1.71*(wave-.48);
      float alpha=smoothstep(-.21,.36,heat)*smoothstep(.0,.076,y)*(1.-smoothstep(.56,1.,y));
      alpha*=1.-smoothstep(.33,.495,abs(st.x-.5));
      vec3 col=mix(vec3(1.35,.036,.0003),vec3(2.8,.46,.005),smoothstep(.12,.72,heat));
      col=mix(col,vec3(3.,1.52,.33),smoothstep(.72,1.49,heat));
      gl_FragColor=vec4(col,alpha*cover);
      #include <colorspace_fragment>
    }`,
  });
  const mesh = new T.InstancedMesh(
    new T.PlaneGeometry(1, 1, 1, 6),
    m,
    fires.length,
  );
  const matrix = new T.Matrix4();
  fires.forEach(([x, y, z, w, h], i) =>
    mesh.setMatrixAt(i, matrix.makeScale(w, h, 1).setPosition(x, y - 0.09, z)),
  );
  mesh.name = "fire-front";
  root.add(mesh);
}
