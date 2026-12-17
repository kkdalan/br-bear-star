import * as T from "three";
import { preference } from "../config/preferences";

// Render in linear colour. Opposite depth samples distinguish a crease from
// a continuous slope. Only the far side of a silhouette receives penumbra,
// and background blur never averages the nearer plush into that background.
export function lens(renderer: T.WebGLRenderer) {
  const size = new T.Vector2();
  const target = new T.WebGLRenderTarget(1, 1, {
    type: renderer.extensions.has("EXT_color_buffer_float")
      ? T.HalfFloatType
      : T.UnsignedByteType,
    depthTexture: new T.DepthTexture(1, 1, T.UnsignedIntType),
    samples: Math.min(renderer.capabilities.maxSamples, 4),
  });
  const uniforms = {
    colour: { value: target.texture },
    depthMap: { value: target.depthTexture },
    px: { value: new T.Vector2() },
    clip: { value: new T.Vector2() },
    focalLength: { value: 1 },
    subject: { value: 9 },
    aperture: { value: 1 },
  };
  const mat = new T.ShaderMaterial({
    uniforms,
    depthTest: false,
    depthWrite: false,
    vertexShader: `varying vec2 st;
      void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: `
    varying vec2 st;
    uniform sampler2D colour,depthMap;
    uniform vec2 px,clip;
    uniform float focalLength,subject,aperture;
    float distanceAt(vec2 p){
      float depth=texture2D(depthMap,p).x;
      return clip.x*clip.y/(clip.y-(clip.y-clip.x)*depth);
    }
    void main(){
      float z=distanceAt(st);
      vec3 c=texture2D(colour,st).rgb;
      float range=clamp(.15*focalLength/z,2.,18.);
      float crease=0.;
      vec2 dir=vec2(.997,.073);
      for(int i=0;i<5;i++){
        vec2 jump=dir*px*range*(.24+float(i)*.19);
        vec2 h=vec2(z-distanceAt(st+jump),z-distanceAt(st-jump));
        vec2 weight=1.-smoothstep(vec2(.25),vec2(.89),abs(h));
        float bend=dot(h,weight)/(.092+.024*float(i));
        crease+=clamp(bend-.038,0.,1.);
        dir=mat2(.809,.588,-.588,.809)*dir;
      }
      float coc=aperture*smoothstep(.061,.92,max(0.,1.-(subject+1.1)/z));
      vec3 acc=c, halo=vec3(0.);
      float sum=1.;
      dir=vec2(.87,.5);
      for(int i=0;i<9;i++){
        float radius=sqrt((float(i)+.5)/9.);
        vec2 delta=dir*px*radius;
        if(coc>.045){
          vec2 uv=st+delta*coc;
          float ok=smoothstep(subject-1.,subject+1.3,distanceAt(uv));
          acc+=min(vec3(2.9),texture2D(colour,uv).rgb)*ok;
          sum+=ok;
        }
        vec3 glow=texture2D(colour,st+delta*min(16.,.01/px.y)).rgb;
        halo+=clamp(glow-.86,vec3(0.),vec3(1.6));
        dir=mat2(-.737,.676,-.676,-.737)*dir;
      }
      c=acc/sum;
      c*=1.-.087*crease*(1.-smoothstep(16.,46.,z));
      c+=halo*.018;
      // Preserve shadow colour while rolling bright water and flame highlights
      // into the display range. Tone mapping is applied once, after blending.
      vec3 bright=max(vec3(0.),c-.72);
      c=min(c,vec3(.72))+bright/(1.+bright*3.52);
      float luma=dot(c,vec3(.213,.715,.072));
      c=mix(vec3(luma),c,1.05);
      c*=vec3(1.035,1.015,1.)-vec3(.057,.042,.006)*(1.-smoothstep(.018,.26,luma));
      c*=1.-.19*dot(st-.5,st-.5);
      gl_FragColor=vec4(max(c,vec3(0.)),1.);
      #include <colorspace_fragment>
    }`,
  });
  const screen = new T.Mesh(new T.PlaneGeometry(2, 2), mat);
  const ortho = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  screen.frustumCulled = false;
  renderer.info.autoReset = false;
  return (scene: T.Scene, camera: T.PerspectiveCamera, distance: number) => {
    renderer.info.reset();
    const quality = preference("quality");
    if (!quality) {
      renderer.render(scene, camera);
      return;
    }
    renderer.getDrawingBufferSize(size);
    target.setSize(size.x, size.y);
    uniforms.px.value.set(1 / size.x, 1 / size.y);
    uniforms.clip.value.set(camera.near, camera.far);
    uniforms.focalLength.value =
      size.y * camera.projectionMatrix.elements[5] * 0.5;
    uniforms.subject.value = distance;
    uniforms.aperture.value = Math.min(
      5.4,
      size.y * (quality === 2 ? 0.0044 : 0.0034),
    );
    renderer.setRenderTarget(target);
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);
    renderer.render(screen, ortho);
  };
}
