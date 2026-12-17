import * as T from "three";
import { air, focus, weather } from "../../../render/weather";
import { climb, foot, skyX, trail } from "./route";

// A continuous walking surface sits just below the collision ramp. The last
// treads condense out of it only as the active walker reaches the high cloud.
export function cloudWalk(root: T.Group, targets: T.Mesh[]) {
  const pick = new T.PlaneGeometry(
    2 * trail.halfWidth,
    trail.run + 11,
    1,
    trail.run,
  );
  const v = pick.attributes.position;
  for (let i = 0; i < v.count; i++) {
    const z = foot - trail.run / 2 + 4.5 - v.getY(i);
    v.setXYZ(i, v.getX(i) + skyX(z), climb(z), z);
  }
  const hit = new T.Mesh(
    pick,
    new T.MeshBasicMaterial({ visible: false, side: T.DoubleSide }),
  );
  root.add(hit);
  targets.push(hit);
  const geo = new T.PlaneGeometry(1, 1, 38, trail.run * 4);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i) * 2,
      z = (0.5 - p.getY(i)) * (foot + trail.descent);
    p.setXYZ(
      i,
      skyX(z) +
        u *
          (3.42 +
            1.8 * T.MathUtils.smoothstep(z, foot - 2, foot + 5) +
            0.42 * Math.sin(0.24 * z) +
            0.19 * Math.sin(3 * z) +
            0.24 * Math.cos(1.6 * z)),
      climb(z) - 0.066 - 0.41 * Math.pow(u, 6),
      z,
    );
  }
  geo.computeVertexNormals();
  const vapour = new T.ShaderMaterial({
    uniforms: {
      ...weather,
      focus,
      foot: { value: foot },
      descent: { value: trail.descent },
    },
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    vertexShader: `varying vec3 p;varying vec2 st; uniform float seconds;
    void main(){
      p=position;st=uv;
      p.y+=(sin(position.x*3.6-seconds)+cos(position.z*2.35+seconds*.81))*(.015+.058*abs(uv.x-.5));
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,
    fragmentShader:
      air +
      `
    varying vec3 p;varying vec2 st;uniform vec3 focus; uniform float foot,descent;
    void main(){
      vec2 q=p.xz*.91-vec2(seconds*.23,seconds*.05);
      float shape=billow(q+billow(q*1.43+seconds*.017));
      float edge=smoothstep(.0,.21,min(st.x,1.-st.x)+.16*(shape-.57));
      float curl=sin(4.6*p.z+shape*5.+2.1*st.x-seconds*.21);
      vec3 colour=mix(vec3(.32,.49,.76),vec3(1.14,1.08,1.03),smoothstep(.19,.82,shape+.085*curl));
      edge*=1.-smoothstep(foot+12.,foot+descent-1.,p.z);
      float steps=(1.-smoothstep(4.,11.,focus.z))*(1.-smoothstep(2.,8.1,p.z));
      float contact=1.-smoothstep(.13,1.34,length(focus.xz-p.xz));
      colour*=1.-.43*contact;
      gl_FragColor=vec4(colour,edge*(1.-steps*.85));
      #include <colorspace_fragment>
    }`,
  });
  const path = new T.Mesh(geo, vapour);
  path.name = "cloud-walk";
  path.renderOrder = 2;
  root.add(path);
  const sculpt = new T.MeshStandardMaterial({
    color: 0xfff0d6,
    roughness: 0.58,
    transparent: true,
  });
  const brass = new T.MeshStandardMaterial({
    color: 0xdfa450,
    metalness: 0.38,
    transparent: true,
  });
  const step = new T.BoxGeometry(5.12, 0.273, 0.51),
    edge = new T.BoxGeometry(5.13, 0.055, 0.043);
  const rows = Array.from({ length: 14 }, (_, i) => {
    const z = 7.75 - i * 0.5,
      y = climb(z);
    const top = new T.Mesh(step, sculpt.clone()),
      trim = new T.Mesh(edge, brass.clone());
    top.name = "heaven-tread";
    top.position.set(0, y - 0.136, z);
    trim.position.set(0, y - 0.04, z + 0.25);
    top.renderOrder = trim.renderOrder = 3;
    top.receiveShadow = trim.receiveShadow = true;
    root.add(top, trim);
    return { z, y, top, trim };
  });
  return () => {
    for (const { z, y, top, trim } of rows) {
      const opacity =
        T.MathUtils.smoothstep(11.8 - focus.value.z, 0, 5.8) *
        (1 - T.MathUtils.smoothstep(z, 4.4, 8.4));
      top.material.opacity = trim.material.opacity = opacity;
      top.visible = trim.visible = opacity > 0.008;
      top.position.y = y - 0.136 - (1 - opacity) * 0.16;
      trim.position.y = top.position.y + 0.096;
    }
  };
}
