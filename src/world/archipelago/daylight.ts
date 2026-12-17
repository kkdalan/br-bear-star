import * as T from "three";

// The sky, ground bounce and shadow sun share one direction. Cloud coordinates
// follow the sight line so the player can never run into a cloud on a mountain.
export const sunlight = new T.Vector3(-11, 12, 6.5);
export function daylight(scene: T.Scene) {
  const elapsed = { value: 0 };
  const material = new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    uniforms: {
      elapsed,
      sunDirection: { value: sunlight.clone().normalize() },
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
      uniform vec3 sunDirection;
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
        vec3 base=mix(vec3(.895,.836,.739),vec3(.179,.487,.793),smoothstep(-.05,.35,h));
        base=mix(base,vec3(.057,.194,.481),smoothstep(.27,1.,h));
        base+=vec3(.48,.31,.17)*pow(sun,8.);
        if(h>.008){
          vec2 uv=d.xz*2.3/(h+.115)+vec2(elapsed*.016,elapsed*.003);
          float f=cumulus(uv);
          float density=smoothstep(.47,.698,f);
          float rim=smoothstep(.47,.63,f)*(1.-smoothstep(.59,.78,f));
          vec3 white=mix(vec3(.81,.852,.877),vec3(1.13,1.04,.914),rim+.36*sun);
          base=mix(base,white,density*smoothstep(.008,.135,h)*.91);
        }
        base+=vec3(1.,.79,.53)*(.49*pow(sun,114.)+smoothstep(.99954,.99979,sun));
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
