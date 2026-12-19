import * as T from "three";
import { sequence } from "../../core/sequence";
import { rainbow } from "../../render/rainbow";

// A small repeating noise field feeds multiple scales of drifting gas and dust.
function cosmos(time: { value: number }, aspect: { value: number }) {
  const random = sequence(7283);
  const noise = new T.DataTexture(
    Uint8Array.from({ length: 256 * 256 }, () => random() * 256),
    256,
    256,
    T.RedFormat,
  );
  noise.wrapS = noise.wrapT = T.RepeatWrapping;
  noise.minFilter = noise.magFilter = T.LinearFilter;
  noise.needsUpdate = true;
  const material = new T.ShaderMaterial({
    uniforms: { time, aspect, field: { value: noise } },
    depthTest: false,
    depthWrite: false,
    vertexShader: `
      varying vec2 v;
      void main(){ v=uv; gl_Position=vec4(position.xy, .999, 1.); }
    `,
    fragmentShader: `
      varying vec2 v;
      uniform sampler2D field;
      uniform float time,aspect;
      float fogLayer(vec2 p){
        float f=0., amp=.54;
        for(int i=0;i<7;i++){
          f+=amp*(texture2D(field,p/256.).r-.5);
          p=mat2(1.65,1.21,-1.21,1.65)*p+13.43;
          amp*=.53;
        }
        return f;
      }
      vec3 stars(vec2 p,float scale,float seed){
        vec2 cell=floor(p*scale);
        vec3 h=fract(vec3(cell.xyx)*vec3(.1031,.1030,.0973)+seed);
        h+=dot(h,h.yzx+33.33);
        h=fract((h.xxy+h.yzz)*h.zyx);
        vec2 d=fract(p*scale)-.21-.58*h.xy;
        float r=length(d)/scale;
        float size=(.00038+.0011*h.z*h.z)*max(1.,length(fwidth(p))*410.);
        float shine=.72+.28*sin(time*(.8+h.y)+h.x*60.);
        vec3 tint=mix(vec3(.46,.68,1.),vec3(1.,.79,.5),h.y);
        return (1.-smoothstep(.11,.21,r*scale))*tint*shine*step(.72,h.x)*(.12+1.5*pow(h.z,5.))*
          (exp(-r*r/(size*size))+.065*exp(-r/(size*1.8)));
      }
      void main(){
        vec2 p=v*vec2(aspect,1.);
        float t=time*.165;
        vec2 flow=vec2(fogLayer(p*2.7+vec2(t,8.)),fogLayer(p*3.2-vec2(t*.7,4.)));
        vec2 q=p+flow*.25;
        q.y+=.042*sin(5.*p.x+flow.x*3.-time*.73);
        float gas=fogLayer(q*6.-vec2(t*1.8,t*.5));
        float dust=fogLayer(q*14.+flow+vec2(11.,t));
        float lane=v.y-.60+.44*(v.x-.4)-.15*sin(6.*v.x+1.1+.42*sin(time*.48))+flow.y*.39;
        float veil=exp(-lane*lane*24.)+.72*exp(-13.*pow(abs(v.x+.17*v.y-.15),2.));
        // Two finer filaments drift through the gaps around the main cloud.
        float upper=v.y-.77-.11*sin(8.*v.x-t*1.6)+flow.x*.32;
        float lower=v.y-.13+.09*cos(9.*v.x+t*2.)-flow.y*.28;
        float wisps=.92*exp(-upper*upper*47.)*smoothstep(.22,.68,v.x)
                   +.78*exp(-lower*lower*60.);
        veil+=wisps;
        float density=veil*pow(max(.0,.53+gas*1.9+dust*.72),3.);
        density+=wisps*max(0.,.12+dust*.74-gas*.25);
        float hue=.81-.88*v.x+.19*v.y+flow.x*.18+.12*gas+time*.016;
        vec3 spectrum=.5+.5*cos(6.283185*(hue+vec3(0.,-.33333,.33333)));
        vec3 color=vec3(.0016,.001,.0045);
        color+=veil*.024*vec3(.47,.11,.89);
        color+=density*(.016+.38*spectrum*spectrum)*(.68+.35*dust);
        color+=stars(p,57.,.37)+stars(p,19.,.72)*1.4;
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }
    `,
  });
  const mesh = new T.Mesh(new T.PlaneGeometry(2, 2), material);
  mesh.frustumCulled = false;
  mesh.renderOrder = -101;
  return mesh;
}

function paint(count: number) {
  const random = sequence(31991);
  const anchors: number[] = [],
    brush: number[] = [],
    tint: number[] = [];
  function dab(
    x: number,
    y: number,
    angle: number,
    orbit: number,
    length: number,
    width: number,
    bend: number,
    hue: number,
    light: number,
    opacity: number,
  ) {
    anchors.push(x, y, angle, orbit);
    brush.push(length, width, bend, random());
    tint.push(hue, light, opacity);
  }
  // Spiral bands use the same spectral coordinates as the door panel.
  for (let id = 0; id < count; id++) {
    for (let i = 0; i < 390; i++) {
      const phase = random() * Math.PI * 2;
      const offset = random();
      const radius = 1 + offset * 0.58;
      dab(
        phase,
        radius,
        0,
        id,
        0.32 + 0.58 * random(),
        0.02 + 0.066 * random(),
        0.48,
        offset,
        random(),
        0.98 * (1 - offset ** 2),
      );
    }
  }
  const g = new T.InstancedBufferGeometry();
  const strip = new T.PlaneGeometry(1, 1, 6, 1);
  g.setIndex(strip.index);
  g.setAttribute("position", strip.attributes.position);
  g.setAttribute(
    "anchor",
    new T.InstancedBufferAttribute(new Float32Array(anchors), 4),
  );
  g.setAttribute(
    "brush",
    new T.InstancedBufferAttribute(new Float32Array(brush), 4),
  );
  g.setAttribute(
    "tint",
    new T.InstancedBufferAttribute(new Float32Array(tint), 3),
  );
  g.instanceCount = anchors.length / 4;
  return g;
}

export function portalSky(count: number) {
  const circles = Array.from({ length: count }, () => new T.Vector3());
  const uniforms = {
    time: { value: 0 },
    aspect: { value: 0 },
    circles: { value: circles },
    selected: { value: 0 },
    pull: { value: 0 },
  };
  const material = new T.ShaderMaterial({
    uniforms,
    side: T.BackSide,
    depthWrite: false,
    depthTest: false,
    blending: T.CustomBlending,
    blendSrc: T.SrcAlphaFactor,
    blendDst: T.OneMinusSrcAlphaFactor,
    blendSrcAlpha: T.OneFactor,
    vertexShader: `
      attribute vec4 anchor,brush;
      attribute vec3 tint;
      uniform float time,aspect,pull,selected;
      uniform vec3 circles[${count}];
      varying vec2 uvBrush;
      varying vec4 pigment;
      ${rainbow}
      // A narrow leading edge and a longer tail make the direction visible.
      // Both ends fade out before the repeating phase wraps.
      float crest(float cycles){
        float d=fract(cycles+.7)-.7;
        float tail=exp(-18.*d*d);
        float head=exp(-345.*d*d);
        return (.58*tail+.78*head)*(1.-smoothstep(.0,.074,d));
      }
      void main(){
        float id=anchor.w,seed=brush.w;
        float a=anchor.z;
        vec2 center=anchor.xy,size=brush.xy;
        float alpha=tint.z;
        vec3 color;
        {
          vec3 orb=circles[int(id)];
          float focus=1.-step(.5,abs(id-selected));
          float spin=mod(id,2.)==1.?-1.:1.;
          float t=anchor.x+spin*(time*(.72+.32*tint.x)+focus*pull*3.6);
          float swirl=.055*sin(3.*t+id-spin*time*1.5+5.*tint.x);
          float radius=anchor.y+swirl-focus*.56*smoothstep(.22,.94,pull);
          center=orb.xy+orb.z*radius*vec2(cos(t),sin(t));
          size*=orb.z;
          a=t+1.570796+.08*sin(t*3.+id);
          float lane=1.1*tint.x+.13*sin(t*2.+id)-time*.046;
          color=rainbow(lane,cos(t)+id)*(.8+.48*tint.y)+.1*focus;
          float arc=(t+position.x*brush.x/max(radius,.5))*spin;
          float gleam=crest(arc*.477465-time*.68+id*.37-.14*tint.x);
          color+=gleam*(.32+.24*color);
          alpha*=1.-(1.-focus)*smoothstep(0.,.32,pull)*.84;
        }
        uvBrush=position.xy*2.;
        vec2 d=position.xy*size;
        d.y+=brush.z*position.x*position.x*size.x;
        vec2 point=center+mat2(cos(a),sin(a),-sin(a),cos(a))*d;
        gl_Position=vec4(point.x/aspect*2.-1.,1.-point.y*2.,.999,1.);
        pigment=vec4(color,alpha);
      }`,
    fragmentShader: `
      varying vec2 uvBrush;
      varying vec4 pigment;
      void main(){
        vec2 q=uvBrush;
        float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00583))));
        float groove=sin(16.*q.y+q.x*2.)*.55+sin(37.*q.y-q.x)*.45;
        float edge=1.-smoothstep(.56,1.07,dot(q,q)+.18*grain+.1*groove);
        gl_FragColor=vec4(pigment.rgb*(.84+.19*groove+.33*grain),pigment.a*edge);
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new T.Mesh(paint(count), material);
  mesh.add(cosmos(uniforms.time, uniforms.aspect));
  mesh.renderOrder = -100;
  mesh.frustumCulled = false;
  function update(
    time: number,
    aspect: number,
    height: number,
    boxes: DOMRect[],
    selected: number,
    pull: number,
  ) {
    uniforms.aspect.value = aspect;
    uniforms.time.value = time;
    uniforms.pull.value = pull;
    uniforms.selected.value = selected;
    boxes.forEach((box, i) =>
      circles[i].set(
        (box.x + box.width / 2) / height,
        (box.y + box.height / 2) / height,
        (box.width * 0.5) / height,
      ),
    );
  }
  return { mesh, update };
}
