import * as T from "three";
import type { SkyUniforms } from "../../environment/lighting";

// The sky, ground bounce and shadow sun share one direction. Cloud coordinates
// follow the sight line so the player can never run into a cloud on a mountain.
export function daylight(scene: T.Scene, skyLight: SkyUniforms) {
  const elapsed = { value: 0 };
  const material = new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    uniforms: {
      elapsed,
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
    fragmentShader: `
      varying vec3 ray;
      uniform float elapsed;
      uniform vec3 sunDirection, moonDirection;
      uniform vec3 horizonColor, skyColor, topColor;
      uniform float darkness;
      float randomAt(vec2 p){
        vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float field(vec2 p){
        vec2 i=floor(p), f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(randomAt(i),randomAt(i+vec2(1.,0.)),f.x),
          mix(randomAt(i+vec2(0.,1.)),randomAt(i+vec2(1.)),f.x),f.y);
      }
      float cumulus(vec2 p){
        float cloud=0.;
        float amp=.53;
        for(int i=0;i<5;i++){
          cloud+=amp*field(p);
          p=mat2(1.63,-1.29,1.29,1.63)*p+vec2(5.4,3.2);
          amp*=.49;
        }
        return cloud;
      }
      void main(){
        vec3 d=normalize(ray);
        float h=max(d.y,0.);
        float sun=max(dot(d,sunDirection),0.);
        float moon=max(dot(d,moonDirection),0.);
        float day=1.-darkness;
        float lowSun=1.-smoothstep(.015,.56,sunDirection.y);
        vec3 base=mix(horizonColor,skyColor,smoothstep(-.05,.35,h));
        base=mix(base,topColor,smoothstep(.27,1.,h));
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
        if(h>.008){
          vec2 uv=d.xz*2.3/(h+.115)+vec2(elapsed*.016,elapsed*.003);
          float f=cumulus(uv);
          float density=smoothstep(.47,.698,f);
          float rim=smoothstep(.47,.63,f)*(1.-smoothstep(.59,.78,f));
          vec3 white=mix(vec3(.81,.852,.877),vec3(1.13,1.04,.914),rim+.36*sun);
          white=mix(white,horizonColor*(.76+.42*rim+.47*sun),lowSun*.87);
          white=mix(white,skyColor*(1.25+rim*.44)+horizonColor*(.23+.42*moon),darkness);
          base=mix(base,white,density*smoothstep(.008,.135,h)*.91);
        }
        gl_FragColor=vec4(base,1.);
        #include <colorspace_fragment>
      }`,
  });
  const sky = new T.Mesh(new T.SphereGeometry(1, 32, 20), material);
  sky.frustumCulled = false;
  sky.renderOrder = 10;
  scene.add(sky);
  return (t: number) => {
    elapsed.value = t;
  };
}
