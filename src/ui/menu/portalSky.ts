import * as T from "three";
import { sequence } from "../../core/sequence";
import { rainbow } from "../../render/rainbow";

// Coordinates use viewport heights so the moon and the curls stay round.
// Warp a continuous stream into opposing eddies. Each brush follows the
// tangent to a contour, including across the transition between two eddies.
const eddies = [
  [0.266, 0.46, 0.207, 8.1],
  [0.69, 0.577, 0.165, -7.8],
  [0.55, 0.927, 0.194, 3.3],
];
function stream(x: number, y: number, aspect: number) {
  for (const [u, v, r, spin] of eddies) {
    const dx = x - u * aspect,
      dy = y - v;
    const radius = r * Math.min(1, aspect * 0.91 + 0.13);
    const a = spin * Math.exp(-(dx * dx + dy * dy) / (radius * radius));
    x += dx * (Math.cos(a) - 1) - dy * Math.sin(a);
    y += dy * (Math.cos(a) - 1) + dx * Math.sin(a);
  }
  return (
    y +
    0.087 * Math.sin(6.9 * x + 0.65) +
    0.035 * Math.sin(12 * x + 5 * y) +
    0.014 * Math.cos(17 * y - 6 * x)
  );
}

// Store the anchors and pigments once. The vertex shader moves the strokes
// along their curves, with a separate orbit for each moving destination.
function paint(aspect: number, count: number) {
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
  for (const [density, size] of [
    [2700, 0.03],
    [7200, 0.011],
    [6300, 0.005],
  ]) {
    for (let i = 0; i < density * Math.min(3, aspect + 0.16); i++) {
      const x = random() * (aspect + 0.1) - 0.05,
        y = random() * 1.1 - 0.05;
      const s = stream(x, y, aspect);
      const dx = stream(x + 0.002, y, aspect) - s,
        dy = stream(x, y + 0.002, aspect) - s;
      const a = Math.atan2(-dx, dy) + 0.19 * (random() - 0.5);
      const ridge =
        Math.sin(19 * s - 1.06) +
        0.35 * Math.sin(39 * s) +
        0.21 * Math.sin(s * 91);
      const light = T.MathUtils.clamp(
        0.18 + ridge * 0.53 + (random() - 0.5) * 0.31,
        0,
        1,
      );
      const width = size * (0.54 + random() * 0.82);
      const length =
        ((0.037 + size * 2) * (0.4 + random())) /
        Math.max(1, Math.hypot(dx, dy) * 220);
      dab(
        x,
        y,
        a,
        -1,
        Math.max(length, width * 2.5, 0.021),
        width,
        (random() - 0.5) * 0.32,
        s * 4.25,
        light,
        size > 0.02 ? 1 : 0.52 + random() * 0.4,
      );
    }
  }
  // Trace connected ribbons through the same field. Distance along each
  // ribbon drives the glints so they travel around, not across, a curl.
  function direction(x: number, y: number) {
    return Math.atan2(
      stream(x - 0.001, y, aspect) - stream(x + 0.001, y, aspect),
      stream(x, y + 0.001, aspect) - stream(x, y - 0.001, aspect),
    );
  }
  // Fill the whole viewport, including corners and the centres of curls.
  // Each new line goes both ways until it merges into painted neighbours.
  const rows = 88,
    cols = Math.ceil(aspect * rows);
  const coverage = new Uint16Array(rows * cols);
  const step = 0.88 / rows;
  function cell(x: number, y: number) {
    return Math.floor(y * rows) * cols + Math.floor(x * rows);
  }
  function ribbon(x0: number, y0: number, id: number) {
    if (coverage[cell(x0, y0)]) return;
    const hue = stream(x0, y0, aspect) * 4.25;
    const width = 0.0021 + random() * 0.0046;
    const phase = random();
    for (const sign of [-1, 1]) {
      let x = x0,
        y = y0,
        overlap = 0;
      for (let d = 0; d < aspect + 3; d += step) {
        if (x < -0.012 || x > aspect + 0.012 || y < -0.012 || y > 1.012) break;
        if (x >= 0 && x < aspect && y >= 0 && y < 1) {
          const cellId = cell(x, y);
          const previous = coverage[cellId];
          if (previous && previous !== id) {
            if (++overlap > 4) break;
          } else {
            coverage[cellId] = id;
            overlap = 0;
          }
        }
        const a = direction(x, y),
          delta = sign * step;
        const mx = x + (Math.cos(a) * delta) / 2,
          my = y + (Math.sin(a) * delta) / 2;
        const b = direction(mx, my);
        dab(
          mx,
          my,
          b,
          -3,
          step * 1.9,
          width,
          sign * Math.sin(b - a) * 1.7,
          hue,
          phase + sign * (d + step / 2),
          (0.42 + 0.38 * random()) * (1 - overlap * 0.17),
        );
        x += Math.cos(b) * delta;
        y += Math.sin(b) * delta;
      }
    }
  }
  // Longer trails first, then seed a shorter trail in each remaining gap.
  let id = 1;
  for (let i = 0; i < rows; i++) ribbon(0.002, (i + 0.5) / rows, id++);
  for (let x = 0; x < cols; x++) {
    for (let y = 0; y < rows; y++) {
      if (!coverage[y * cols + x])
        ribbon((x + 0.5) / rows, (y + 0.5) / rows, id++);
    }
  }
  // Keep each dab in polar coordinates relative to its own star. Rotate
  // the brush direction with its centre so the marks stay tangential.
  const unit = Math.min(1, aspect);
  function star(u: number, v: number, r: number, moon = false) {
    r *= unit;
    for (let i = 0; i < (moon ? 2150 : 550); i++) {
      const angle = random() * Math.PI * 2,
        radius = random(),
        d = radius * r;
      const light =
        1.04 -
        1.15 * radius +
        0.12 * Math.sin(radius * 37) +
        0.3 * (random() - 0.5);
      dab(
        u * aspect,
        v,
        angle,
        moon ? -4 : -2,
        Math.min(d * 1.5, r * 0.13 + r * 0.27 * random()),
        r * (0.043 + 0.069 * random()),
        Math.min(1, (r * 0.11) / (d + 0.003)),
        d,
        light,
        radius,
      );
    }
  }
  star(0.085, 0.128, 0.097);
  star(0.17, 0.075, 0.045);
  star(0.37, 0.167, 0.075);
  star(0.64, 0.235, 0.06);
  star(0.095, 0.834, 0.115);
  star(0.9, 0.756, 0.072);
  star(
    aspect < 0.85 ? 0.895 : 0.885,
    aspect < 0.85 ? 0.17 : 0.147,
    aspect < 0.85 ? 0.145 : 0.158,
    true,
  );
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
        if(id>=0.){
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
        }else if(id==-3.){
          // Sample continuous distance, including the overlapping ends of dabs.
          float arc=tint.y+position.x*size.x;
          float speed=.31+.045*sin(tint.x*13.);
          float light=crest((arc-time*speed)*2.35+tint.x*4.);
          vec3 ink=rainbow(tint.x-time*.046,arc);
          color=ink*(.8+.56*light)+light*.48;
          alpha=min(1.,alpha*(.43+1.34*light));
          size.y*=1.+.38*light;
        }else if(id==-2. || id==-4.){
          bool moon=id==-4.;
          float r=tint.z;
          // Rotate the outer moonlight without turning the crescent itself.
          float speed=moon ? .77*smoothstep(.46,.63,r) : 1.4-.18*floor(3.*r);
          a+=time*speed;
          vec2 radial=vec2(cos(a),sin(a));
          center+=radial*tint.x;
          a+=1.570796;
          bool gold=moon ? r<.46 && length(r*radial-vec2(.15,-.12))>.39 : r<.18;
          float glint=.5+.5*cos(3.*anchor.z-8.*r);
          color=mix(vec3(.023,.086,.29),vec3(1.,.94,.5),pow(clamp(tint.y,0.,1.),1.45));
          if(gold) color=vec3(.96,.40+.32*seed,.007);
          color*=.72+.55*glint;
          alpha=min(1.,3.4*(1.-r));
        }else{
          float p=fract(seed+time*.5);
          center+=vec2(cos(a),sin(a))*(p-.5)*size.x*.93;
          alpha*=smoothstep(0.,.15,min(p,1.-p));
          vec3 blue=mix(vec3(.004,.009,.047),vec3(.034,.122,.34),seed*seed);
          float lane=tint.x-time*.046;
          color=mix(blue,rainbow(lane,center.x*3.)*(.38+.48*seed),.035+.965*tint.y);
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
  const mesh = new T.Mesh(new T.InstancedBufferGeometry(), material);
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
    if (aspect !== uniforms.aspect.value) {
      uniforms.aspect.value = aspect;
      mesh.geometry.dispose();
      mesh.geometry = paint(aspect, count);
    }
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
