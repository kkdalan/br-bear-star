import * as T from "three";
import {
  constellations,
  starDrawing,
  starReveal,
  gateSlope,
} from "../../render/constellations";
import { air, weather } from "../../render/weather";
import type { SkyUniforms } from "../../environment/lighting";

// The sky, ground bounce and shadow sun share one direction. Cloud coordinates
// follow the sight line so the player can never run into a cloud on a mountain.
export function daylight(scene: T.Scene, skyLight: SkyUniforms) {
  const elapsed = { value: 0 };
  const showMoon = { value: true };
  const material = new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    uniforms: {
      elapsed,
      showMoon,
      constellations,
      starReveal,
      gateSlope: { value: gateSlope },
      ...weather,
      ...skyLight,
    },
    vertexShader: `
      varying vec3 ray;
      void main(){
        ray=position;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position.z=gl_Position.w;
      }
    `,
    fragmentShader:
      air +
      starDrawing +
      `
      varying vec3 ray;
      uniform float elapsed, starReveal;
      uniform bool showMoon;
      uniform vec2 gateSlope;
      uniform vec3 sunDirection, moonDirection;
      uniform vec3 horizonColor, skyColor, topColor;
      uniform float darkness;
      float randomAt(vec2 p){
        vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      void main(){
        vec3 d=normalize(ray);
        float h=max(d.y,0.);
        float sun=max(dot(d,sunDirection),0.);
        float moon=showMoon ? max(dot(d,moonDirection),0.) : 0.;
        float day=1.-darkness;
        float lowSun=1.-smoothstep(.015,.56,sunDirection.y);
        vec3 base=mix(horizonColor,skyColor,smoothstep(-.025,.226,h));
        base=mix(base,topColor,smoothstep(.14,.87,h));
        base+=vec3(.48,.31,.17)*pow(sun,8.)*day;
        base+=vec3(.74,.31,.07)*pow(sun,19.)*lowSun*day;
        if(darkness>.5 && h>.035){
          // Directional cubemap coordinates keep the stars fixed during orbit.
          vec3 a=abs(d);
          vec2 grid=a.y>max(a.x,a.z)?d.xz/a.y:(a.x>a.z?d.zy/a.x:d.xy/a.z);
          grid*=81.;
          vec2 cell=floor(grid);
          float seed=randomAt(cell);
          vec2 centre=.2+.6*vec2(randomAt(cell+5.57),randomAt(cell+.82));
          float point=1.-smoothstep(.005,.044+.084*pow(seed,9.),length(fract(grid)-centre));
          float shine=.82+.18*sin(2.*elapsed+seed*314.);
          base+=vec3(.75,.86,1.)*point*step(.925,seed)*shine*
            smoothstep(.5,.97,darkness)*smoothstep(.035,.24,h);
        }
        base+=vec3(.18,.26,.49)*darkness*(.2*pow(moon,51.)+.68*pow(moon,620.));
        base+=vec3(.96,.97,1.)*darkness*smoothstep(.99938,.99947,moon);
        base+=vec3(1.,.79,.53)*day*(.49*pow(sun,114.)+smoothstep(.99954,.99979,sun));
        if(h>.003){
          vec2 p=d.xz*1.5/(h+.092)-vec2(.021,.009)*elapsed;
          vec2 shift=vec2(sunDirection.x,.28+sunDirection.z)*.47;
          float body=billow(p+.32*billow(p*1.81+vec2(.015*elapsed,0.)));
          float cap=billow(p+shift);
          float fine=billow(p*3.9+elapsed*.021);
          float f=body+.137*(fine-.5);
          float veil=smoothstep(.477,.653,f);
          float edge=clamp(.58+2.7*(body-cap)+.56*(fine-.5),0.,1.);
          float silver=pow(1.-abs(veil-.48),2.)*.35*pow(sun,3.);
          vec3 cloud=mix(vec3(.35,.46,.67),vec3(1.03,1.017,.988),edge);
          cloud=mix(cloud,horizonColor*(.58+.8*edge)+vec3(.39,.085,.057)*edge,lowSun*.85);
          cloud=mix(cloud,skyColor*(.76+edge*.87)+horizonColor*(.11+.62*moon),darkness);
          float mist=smoothstep(.003,.093,h);
          base=mix(base,cloud,veil*mist*.94)+silver*mist*day;
          // Keep the destination readable through cloud and early dawn.
          vec3 figures=starFigures(d,mix(darkness,1.,starReveal),elapsed);
          base+=figures*mix(1.-.72*veil,2.5,starReveal);
          if(starReveal>0.){
            float r=distance(d,normalize(vec3(gateSlope.x,1.,gateSlope.y)));
            float halo=.09*exp(-r*175.)+.75*exp(-r*r*180000.);
            base+=vec3(1.,.72,.31)*halo*starReveal*(1.+.14*sin(elapsed*4.));
          }
          base+=vec3(.12,.104,.089)*smoothstep(.57,.85,billow(p*vec2(.61,2.4)+elapsed*.013))*day;
        }
        // Snow line beyond the eastern pass. Directional sampling keeps the
        // skyline continuous when the player pans across the castle.
        float range=(1.-smoothstep(46.,122.,distance(cameraPosition.xz,vec2(73.,-255.))))*
          (1.-smoothstep(53.,106.,cameraPosition.y))*smoothstep(-.58,.43,d.x);
        if(range>.001 && d.y>0. && d.y<.56){
          vec2 dir=normalize(d.xz);
          for(int ridge=0;ridge<2;ridge++){
            float nearBand=float(ridge);
            vec2 v=dir*2.5+vec2(12.,19.)*nearBand;
            float crest=.099+.32*billow(v)+.038*(billow(6.*v)-.5)-nearBand*.093;
            float below=crest-h;
            float mask=smoothstep(-.001,.002,below)*smoothstep(0.,.105,h);
            if(mask>.0){
              vec2 rock=vec2(atan(dir.y,dir.x),h)*38.+nearBand*27.;
              rock.x+=rock.y*.53+.78*billow(rock*.65);
              float cracks=billow(rock*vec2(2.2,.91));
              float scree=billow(rock*5.9);
              float light=clamp(.41+1.95*(cracks-.5)+.72*(scree-.5)+.14*sunDirection.x,0.,1.);
              float snow=smoothstep(.195,.252,h+cracks*.123+.112*scree-.112-nearBand*.06);
              vec3 stone=mix(vec3(.066,.083,.126),vec3(.34,.30,.284),light);
              vec3 ice=mix(vec3(.393,.498,.651),vec3(1.,.87,.691),light);
              vec3 peak=mix(stone,ice,snow)*mix(vec3(.067,.095,.165),vec3(1.),day);
              float haze=1.-smoothstep(.048,.232,h+.12*(billow(rock*vec2(.16,1.1)+elapsed*.006)-.52));
              peak=mix(peak,horizonColor,.26+.62*haze-.084*nearBand);
              base=mix(base,peak,range*mask);
            }
          }
        }
        gl_FragColor=vec4(base,1.);
        #include <colorspace_fragment>
      }`,
  });
  const sky = new T.Mesh(new T.SphereGeometry(1, 32, 20), material);
  sky.onBeforeRender = (_renderer, _scene, camera) => {
    showMoon.value = !camera.userData.lunarCloseUp;
  };
  sky.frustumCulled = false;
  sky.renderOrder = 10;
  scene.add(sky);
  return (t: number) => {
    elapsed.value = t;
  };
}
