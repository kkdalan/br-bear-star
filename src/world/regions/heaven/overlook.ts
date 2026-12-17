import * as T from "three";
import { trail } from "./route";
import { air, weather } from "../../../render/weather";
import type { SkyUniforms } from "../../../environment/lighting";

// Draw the actual archipelago once from above when entering the cloud world.
// Colour and depth form the distant relief. The cost of the nine islands,
// their forests and villages is paid only on entry, not on every sky frame.
export const seaCentreZ = -72;
export function overlook(
  set: T.Scene,
  surface: T.Object3D[],
  light: SkyUniforms,
) {
  const size = 2048,
    span = 1280;
  const survey = new T.WebGLRenderTarget(size, size, {
    depthTexture: new T.DepthTexture(size, size, T.UnsignedIntType),
    generateMipmaps: true,
    minFilter: T.LinearMipmapLinearFilter,
  });
  const eye = new T.OrthographicCamera(
    -span / 2,
    span / 2,
    span / 2,
    -span / 2,
    1,
    140,
  );
  eye.position.set(-176, 100, -240);
  eye.up.set(0, 0, -1);
  eye.lookAt(-176, 0, -240);
  const sun = new T.DirectionalLight(0xffefd9, 2.16);
  sun.position.set(-25, 48, 24);
  const group = new T.Scene();
  group.add(sun, new T.HemisphereLight(0xe1f3ff, 0xceb8b1, 1.53));
  const mat = new T.ShaderMaterial({
    uniforms: {
      ...weather,
      night: light.darkness,
      haze: light.horizonColor,
      albedo: { value: survey.texture },
      heightMap: { value: survey.depthTexture },
    },
    vertexShader: `uniform sampler2D heightMap;varying vec2 st;varying vec3 p;
    void main(){
      st=uv;
      float h=99.-139.*texture2D(heightMap,uv).r;
      p=vec3(position.x*.35,max(-.7,h*.16),-position.y*.35);
      if(abs(p.x)>222.)p.x*=3.;
      if(abs(p.z)>222.)p.z*=3.;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,
    fragmentShader:
      air +
      `varying vec2 st; varying vec3 p; uniform float night; uniform vec3 haze;
    uniform sampler2D albedo,heightMap;
    void main(){
      vec3 rgb=texture2D(albedo,st).rgb;
      float h=99.-139.*texture2D(heightMap,st).r;
      float sea=1.-smoothstep(-.38,-.14,h);
      vec2 q=p.xz;
      float edge=smoothstep(197.,222.,max(abs(p.x),abs(p.z)));
      float swell=billow(.057*q+seconds*vec2(.08,.012));
      rgb=mix(rgb,vec3(.03,.215,.33),edge);
      rgb*=1.+sea*.45*(swell-.49);
      float glimmer=pow(smoothstep(.42,.92,eddy(q*1.57+vec2(seconds*.47,0.))),9.);
      rgb+=vec3(.31,.41,.45)*glimmer*sea*max(0.,swell-.38);
      float shadow=0.;
      for(int j=1;j<=4;j++){
        float d=float(j)*.83;
        float k=99.-139.*texture2D(heightMap,st+d*vec2(-.0014,-.0012)).r;
        shadow+=smoothstep(0.,1.3,k-h-d*.88);
      }
      rgb*=1.-shadow*.099;
      float clouds=billow(q*.021-vec2(seconds*.005,.0));
      rgb*=1.-.29*smoothstep(.53,.74,clouds);
      rgb=mix(rgb,vec3(.53,.74,.9),.083+.055*edge);
      rgb=mix(rgb,vec3(.85,.91,1.),.7*smoothstep(.65,.91,clouds));
      rgb*=mix(vec3(1.),vec3(.117,.183,.38),night);
      // Blend the sea into the sky before the camera far plane, including
      // the view down the return path from the first cloud landing.
      float distanceToEye=1./gl_FragCoord.w;
      float veil=smoothstep(257.,403.,distanceToEye+19.*(clouds-.5));
      gl_FragColor=vec4(mix(rgb,haze,veil),1.);
      #include <colorspace_fragment>
    }`,
  });
  const mesh = new T.Mesh(new T.PlaneGeometry(span, span, 480, 480), mat);
  mesh.name = "highland-overlook";
  mesh.position.set(0, -trail.altitude, seaCentreZ);
  mesh.frustumCulled = false;
  set.add(mesh);
  return (renderer: T.WebGLRenderer) => {
    const old = renderer.getRenderTarget(),
      shadows = renderer.shadowMap.enabled;
    const visibility = surface.map((o) => o.visible);
    try {
      renderer.shadowMap.enabled = false;
      for (const node of surface) {
        if (
          node.name === "meadow-grass" ||
          node.name === "gate-pines" ||
          node instanceof T.Light
        )
          continue;
        if (node.userData.occluder || node.name.startsWith("terrain-"))
          node.visible = true;
        group.add(node);
      }
      renderer.setRenderTarget(survey);
      renderer.render(group, eye);
    } finally {
      group.remove(...surface);
      surface.forEach((o, i) => {
        o.visible = visibility[i];
      });
      renderer.setRenderTarget(old);
      renderer.shadowMap.enabled = shadows;
    }
  };
}
