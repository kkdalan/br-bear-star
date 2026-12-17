import * as T from "three";
import { air, weather, focus } from "./weather";
import { finishMould } from "../world/buildings/kit";

// Instance centres remain in world space. Each wisp has its own rolling
// noise and scattering profile. No opaque sphere intersects the walker.
export function mistMaterial(smoke: boolean) {
  return new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { ...weather, focus },
    vertexShader: `
      uniform float seconds;
      varying vec2 st; varying float seed,dist;
      void main(){
        st=position.xy*2.;
        vec4 center=modelMatrix*instanceMatrix[3];
        seed=float(gl_InstanceID)*2.573;
        vec4 mv=viewMatrix*center;
        dist=-mv.z;
        vec2 scale=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz));
        mv.xy+=position.xy*scale;
        mv.x+=sin(seconds*.38+seed)*.048*scale.x;
        mv.y+=cos(seconds*.51+seed*.27)*.052*scale.y;
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:
      air +
      `
      varying vec2 st; varying float seed,dist;
      uniform vec3 focus;
      void main(){
        vec2 q=st*1.8+seed*.76-vec2(seconds*.14,seconds*${smoke ? ".44" : ".044"});
        float cloud=billow(q+sin(q.yx*.71+seconds*.29)*.41);
        float len=length(st)+.61*(.52-cloud);
        float alpha=(1.-smoothstep(.41,1.,len))*(1.-smoothstep(.88,1.,length(st)));
        float light=clamp(.45+.38*st.y-.21*st.x+.94*(cloud-.46),0.,1.);
        ${
          smoke
            ? `
          vec3 rgb=mix(vec3(.023,.016,.021),vec3(.28,.22,.19),light);
          rgb+=vec3(.45,.074,.018)*max(0.,-st.y-.23);
          alpha*=.69;
        `
            : `
          vec3 rgb=mix(vec3(.36,.51,.74),vec3(1.11,1.059,.99),smoothstep(.02,.77,light));
          rgb+=vec3(.19,.137,.097)*smoothstep(.48,.89,len);
          alpha*=.79*smoothstep(.8,3.,dist);
          alpha*=1.-.975*smoothstep(27.,58.,focus.z-cameraPosition.z)*smoothstep(.85,1.,viewMatrix[1].z);
          alpha*=1.-.95*(1.-smoothstep(.0,1.4,distance(cameraPosition,focus)-dist))*smoothstep(.0,1.,-st.y+.4);
        `
        }
        gl_FragColor=vec4(rgb,alpha);
        #include <colorspace_fragment>
      }`,
  });
}
export const mist = finishMould(new T.PlaneGeometry(), mistMaterial(false));
