import * as T from "three";
import type { SkyUniforms } from "../../environment/lighting";
import { air, weather, paws } from "../../render/weather";
import { shoreMirror } from "../../render/shoreMirror";
import { lagoon } from "../regions";
import { seaLevel, pearlLight } from "../regions/lagoon/basin";
import { regions } from "./regions";

export function sea(scene: T.Scene, sky: SkyUniforms) {
  const shores = { value: regions.map((r) => new T.Vector3(r.x, r.z, r.r)) };
  const surface = new T.MeshStandardMaterial({ roughness: 0.26 });
  // Dense mesh across the playable archipelago, with a continuous skirt out
  // to the horizon. The physics waterline stays at mean sea level.
  const g = new T.PlaneGeometry(440, 440, 336, 336);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    if (Math.abs(p.getX(i)) > 219) p.setX(i, Math.sign(p.getX(i)) * 610);
    if (Math.abs(p.getY(i)) > 219) p.setY(i, Math.sign(p.getY(i)) * 610);
  }
  const mesh = new T.Mesh(g, surface);
  mesh.name = "tidal-water";
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = seaLevel;
  mesh.receiveShadow = true;
  scene.add(mesh);
  const mirror = shoreMirror(seaLevel, mesh);
  mesh.userData.mirror = mirror.capture;
  const varying = "varying vec3 seaPoint;\n";
  const wave = `float wave(vec2 p,float t){
    return sin(dot(p,vec2(.84,.39))-t*1.27)*.048
      +sin(dot(p,vec2(-.47,1.31))-t*1.62+.46*sin(.6*p.x))*.029
      +sin(dot(p,vec2(.29,.44))+t*.94)*.029;
  }`;
  surface.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, sky, weather, mirror.uniforms, { shores, paws });
    s.vertexShader =
      varying +
      wave +
      "uniform float seconds;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        `
      #include <begin_vertex>
      seaPoint=(modelMatrix*vec4(position,1.)).xyz;
      float h=wave(seaPoint.xz,seconds);
      seaPoint.y+=h; transformed.z+=h;
    `,
      );
    s.fragmentShader =
      varying +
      wave +
      air +
      `
      uniform vec3 sunDirection,moonDirection,horizonColor,skyColor,paws[3];
      uniform float darkness,mirrorReady;
      uniform sampler2D shoreImage;
      uniform mat4 projected;
      uniform vec3 shores[${regions.length}];
      float ripples(vec2 q,float t){
        vec2 w=q*vec2(1.82,2.91);
        vec2 distort=texture2D(turbulence,(w*.39-t*.27)/256.).xy;
        float small=eddy(w+t*vec2(.42,-1.24)+distort*2.3);
        small+=.53*eddy(q*6.7-t*vec2(1.27,.78)+distort*3.7);
        small+=.17*eddy(q*15.3+t*vec2(.98,1.22));
        return wave(q,t)+small*.043;
      }
    ` +
      s.fragmentShader
        .replace(
          "#include <color_fragment>",
          `
      #include <color_fragment>
      float t=seconds;
      vec2 p=seaPoint.xz;
      vec3 eye=normalize(cameraPosition-seaPoint);
      float dist=distance(cameraPosition,seaPoint);
      float d=500.;
      for(int i=0;i<${regions.length};i++)d=min(d,distance(p,shores[i].xy)-shores[i].z);
      vec2 bay=p-vec2(${lagoon.x.toFixed(1)},${lagoon.z.toFixed(1)});
      // Bioluminescence lives on the same moving surface as the reflections.
      // Its footprint shares the dive coordinates, without an outline or beam.
      vec2 pool=(bay-vec2(${pearlLight.x.toFixed(2)},${pearlLight.z.toFixed(2)}))/${pearlLight.r.toFixed(2)};
      float cove=length(vec2(bay.x*.87,bay.y+7.))+.38*sin(bay.x*.76)+.37*sin(bay.y*1.13+bay.x*.41);
      float trail=length(vec2(min(bay.x-5.,0.),bay.y+9.+sin(bay.x*.4)*1.1+max(bay.x-8.,0.)*.21));
      d=max(d,max(7.-cove,2.89-trail));
      float h=ripples(p,t),eps=.043+min(dist*.0018,.26);
      vec2 tilt=(vec2(ripples(p+vec2(eps,0),t),ripples(p+vec2(0,eps),t))-h)/eps;
      float wake=0.;
      for(int i=0;i<3;i++){
        vec2 r=p-paws[i].xz;
        float f=length(r);
        float front=smoothstep(.18,.51,f)*(1.-smoothstep(.58,2.25,f))*(1.-smoothstep(.55,1.34,abs(paws[i].y-seaPoint.y)));
        tilt+=r/max(f,.001)*front*.12*cos(19.*f-5.1*t);
        wake+=front*max(0.,sin(18.*f-5.1*t+5.6*h+dot(tilt,r)*2.));
      }
      vec3 N=normalize(vec3(-tilt.x,1.,-tilt.y));
      vec3 R=reflect(-eye,N);
      float grazing=pow(1.-clamp(dot(eye,N),0.,1.),3.4);
      float value=eddy(p*.74-t*.23);
      float reef=1.-smoothstep(-.74,10.,d+value*.62+h*3.);
      vec3 water=mix(vec3(.007,.096,.173),vec3(.069,.495,.416),reef);
      water*=.86+.21*value+.83*h;
      float aspect=max(R.y,0.);
      vec3 reflected=mix(horizonColor,skyColor,smoothstep(0.,.82,aspect));
      vec4 proj=projected*vec4(p.x,${seaLevel},p.y,1.);
      vec2 uv=proj.xy/max(.001,proj.w)*.5+.5;
      uv+=vec2(-tilt.x,tilt.y)*(.038+min(.045,1./dist));
      float inside=smoothstep(0.,.048,min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y)));
      reflected=mix(reflected,texture2D(shoreImage,uv).rgb,inside*mirrorReady*.9);
      float lace=billow(p*3.1+tilt+t*.22);
      float edge=d+.19+sin(t*1.31+p.y*.62)*.26+h*3.+.53*(value-.51);
      float foam=(1.-smoothstep(.03,.76,abs(edge)))*smoothstep(.26,.64,lace+tilt.y);
      foam+=.54*max(0.,wake)*smoothstep(.28,.69,lace);
      foam+=.43*smoothstep(.66,.76,lace)*smoothstep(.45,.91,value)*(1.-smoothstep(.6,2.6,abs(d)));
      diffuseColor.rgb=mix(water,vec3(.84,.954,.931),min(1.,foam))*(1.-grazing*.74);
      if(dot(pool,pool)<9.){
        vec2 flow=pool+tilt*.52+.13*vec2(sin(t*.74+pool.y*3.2),cos(t*.57+pool.x*3.7));
        float fleck=billow(p*5.1+tilt*2.7+vec2(.32,-.64)*t);
        float wash=exp(-dot(flow,flow)*1.27)*(1.-smoothstep(2.,2.9,length(pool)));
        float pulse=.87+.13*sin(t*1.48+pool.x+pool.y);
        float pearl=smoothstep(.55,.82,fleck+.18*lace);
        float scatter=smoothstep(.54,.82,lace+tilt.y*.6);
        totalEmissiveRadiance+=wash*pulse*(
           vec3(.035,1.28,1.53)*(.62+value*.44+scatter*.91)
          +vec3(1.5,1.72,1.59)*(pearl*pearl*2.38+.27*scatter+.18*wash)
        );
      }
      vec3 source=normalize(mix(sunDirection,moonDirection,darkness));
      float glint=pow(max(0.,dot(R,source)),510.);
      totalEmissiveRadiance+=reflected*(.094+.72*grazing)+glint*mix(vec3(2.6,2.1,1.5),vec3(.39,.58,.77),darkness);
    `,
        )
        .replace(
          "#include <normal_fragment_maps>",
          `
      #include <normal_fragment_maps>
      normal=mat3(viewMatrix)*N;
    `,
        );
  };
  return (time: number) => {
    weather.seconds.value = time;
  };
}
