import { portalSky } from "./portalSky";
import * as T from "three";
import { Pose } from "../../animation/pose";
import type { Friend } from "../../characters/friends";
import { prop } from "../../items/props";

const { smoothstep, lerp } = T.MathUtils;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");

function dais() {
  const disk = new T.Mesh(
    new T.PlaneGeometry(7.2, 7.2),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { contact: { value: 1 } },
      vertexShader: `varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `uniform float contact; varying vec2 v;
      void main(){
        float r=length(v);
        float ring=exp(-abs(r-.411)*450.)+.7*exp(-abs(r-.385)*550.);
        vec3 glass=mix(vec3(.43,.91,1.),vec3(.95,.61,1.),.5+v.x);
        float glow=exp(-abs(r-.41)*52.);
        float alpha=.21*(1.-smoothstep(.39,.42,r))+.23*glow+.64*ring;
        float shadow=contact*exp(-105.*dot(v-vec2(.04,-.12),v-vec2(.04,-.12)));
        gl_FragColor=vec4(mix(glass+ring+.18*glow,vec3(.21,.06,.47),shadow),alpha+.31*shadow);
      }`,
    }),
  );
  disk.rotation.x = -Math.PI / 2;
  disk.position.set(0, -0.02, -0.85);
  return disk;
}

export function portalRoom(canvas: HTMLCanvasElement, count: number) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true });
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 60);
  camera.position.z = 24;
  scene.background = new T.Color(0x101e51);
  const sky = portalSky(count);
  const key = new T.DirectionalLight(0xffeedb, 2.4);
  key.position.set(-4, 6, 5);
  const rim = new T.DirectionalLight(0x9cfaff, 3.2);
  rim.position.set(3, 3, -4);
  const stage = new T.Group(),
    door = prop("portal"),
    pivot = new T.Group();
  stage.rotation.x = 0.28;
  stage.position.y = -1.34;
  door.position.set(-0.67, 0.22, -1.98);
  door.rotation.y = 0.29;
  door.scale.set(2.27, 1.87, 1.54);
  door.getObjectByName("door-leaf")!.rotation.y = -1.63;
  const floor = dais();
  // Streaks spiral from the platform into the same point as the character.
  const particles = new T.BufferAttribute(new Float32Array(108 * 3), 3);
  const trail = new T.Points(
    new T.BufferGeometry().setAttribute("position", particles),
    new T.PointsMaterial({
      color: 0xfff2ce,
      size: 2.6,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
  );
  trail.frustumCulled = false;
  stage.add(floor, door, pivot, trail);
  scene.add(
    sky.mesh,
    key,
    rim,
    new T.HemisphereLight(0xfff5ff, 0xffdecc, 1.86),
    stage,
  );
  let hero: Friend,
    pose: Pose,
    time = 0;
  const origin = new T.Vector3(0.26, 1.36, 0);
  function show(model: Friend) {
    time = 0;
    hero = model;
    pose = new Pose();
    hero.root.position.y = -1.36;
    pivot.add(hero.root);
  }
  function clear() {
    pivot.clear();
    hero.root.position.setScalar(0);
  }
  function tick(
    dt: number,
    bubbles: HTMLElement[],
    selected: number,
    progress: number,
  ) {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    const density = Math.min(devicePixelRatio, 1.6);
    if (
      canvas.width !== Math.floor(w * density) ||
      canvas.height !== Math.floor(h * density)
    ) {
      renderer.setDrawingBufferSize(w, h, density);
    }
    const height = Math.max(9.48, ((w / h < 0.79 ? 8.9 : 10.9) * h) / w);
    camera.top = height / 2;
    camera.bottom = -camera.top;
    camera.right = (camera.top * w) / h;
    camera.left = -camera.right;
    camera.updateProjectionMatrix();
    if (!reduced.matches) time += dt;
    const boxes = bubbles.map((b) => b.getBoundingClientRect());
    sky.update(time, w / h, h, boxes, selected, progress);
    // Use the actual bubble, including its bob and the current viewport, as
    // the end of the flight. Convert from screen space into stage coordinates.
    const box = boxes[selected];
    const x = (box.left + box.width / 2) / w - 0.5,
      y = 0.5 - (box.top + box.height / 2) / h;
    const target = stage.worldToLocal(
      new T.Vector3((x * height * w) / h, y * height, 3),
    );
    const turn = smoothstep(progress, 0, 0.35);
    const pull = smoothstep(progress, 0.16, 0.87);
    const lift = Math.sin(pull * Math.PI);
    const stride = reduced.matches ? 0 : 1 - smoothstep(time, 0, 0.65);
    floor.material.uniforms.contact.value =
      1 - smoothstep(progress, 0.12, 0.48);
    trail.visible = progress > 0.09 && progress < 0.88;
    if (trail.visible) {
      trail.material.opacity =
        0.95 * Math.sin(((progress - 0.09) / 0.79) * Math.PI);
      const v = new T.Vector3();
      for (let i = 0; i < particles.count; i++) {
        const phase = (i / particles.count + progress * 1.6) % 1;
        const f = T.MathUtils.clamp(pull + (phase - 0.38) * 0.75, 0, 1);
        const theta = phase * 9 + ((i % 3) * Math.PI * 2) / 3 + progress * 7;
        const radius = (1 - f) * (0.86 + 0.16 * Math.sin(i * 13));
        v.lerpVectors(origin, target, f);
        particles.setXYZ(
          i,
          v.x + radius * Math.cos(theta),
          v.y + 0.98 * Math.sin(f * Math.PI) + radius * Math.sin(theta),
          v.z + radius * Math.cos(theta + 0.86),
        );
      }
      particles.needsUpdate = true;
    }
    pose.update(
      hero,
      time,
      dt,
      2.6 * stride,
      false,
      false,
      lift,
      lift * 3,
      false,
    );
    pivot.position.lerpVectors(origin, target, pull);
    pivot.position.y += 0.98 * lift;
    pivot.position.z -= stride * 1.12;
    pivot.position.x -= stride * 0.55;
    pivot.scale.setScalar(1 - smoothstep(progress, 0.25, 0.88));
    pivot.rotation.y = lerp(0.06 * Math.sin(time), Math.sign(x) * 1.24, turn);
    pivot.rotation.z = -Math.sign(x) * lift * 0.67;
    hero.head.rotation.y +=
      T.MathUtils.clamp(x * 1.25, -0.36, 0.36) * (1 - turn);
    hero.head.rotation.x -= y * 0.85 * (1 - turn);
    renderer.render(scene, camera);
  }
  return { show, clear, tick };
}
