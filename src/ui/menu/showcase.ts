import { wardrobe } from "../../items/wardrobe";
import * as T from "three";
import type { Friend } from "../../characters/friends";
import { Pose } from "../../animation/pose";
import type { ItemPreview } from "../../items/types";
import { wheelSpeed } from "../../config/preferences";

// Copy only the rig, before the first meal or pose. Geometry, fabric and fur
// buffers are shared. The preview never moves an actor or touches its save.
export function displayRig(source: Friend): Friend {
  const root = new T.Group();
  root.scale.setScalar(source.spec.scale);
  const nodes = new Map<T.Object3D, T.Object3D>();
  function pair(a: T.Object3D, b: T.Object3D) {
    nodes.set(a, b);
    a.children.forEach((node, i) => pair(node, b.children[i]));
  }
  const body = source.body.clone();
  root.add(body);
  pair(source.body, body);
  const copy = <U extends T.Object3D>(obj: U) => nodes.get(obj)! as U;
  const torso = copy(source.torso),
    arms = source.arms.map(copy),
    paws = source.paws.map(copy);
  return {
    torso,
    wardrobe: wardrobe(
      torso,
      arms,
      paws,
      copy(source.head),
      source.legs.map(copy),
      source.spec.id === "dog" ? 0 : 1,
    ),
    spec: source.spec,
    root,
    body,
    head: copy(source.head),
    tail: copy(source.tail),
    restingMouth: source.restingMouth && copy(source.restingMouth),
    legs: source.legs.map(copy),
    arms,
    paws,
    eyes: source.eyes.map(copy),
    lids: source.lids.map(copy),
    ears: source.ears.map(copy),
    pile: source.pile.map(copy),
  };
}

function plinth(stand: T.Group) {
  // Turned honey-coloured rim, a velvet top and a sewn edge.
  function layer(color: number, profile: number[][]) {
    const shape = new T.LatheGeometry(
      profile.map(([r, y]) => new T.Vector2(r, y)),
      96,
    );
    stand.add(
      new T.Mesh(shape, new T.MeshStandardMaterial({ color, roughness: 0.88 })),
    );
  }
  layer(0xb36a35, [
    [0, -0.205],
    [1.18, -0.205],
    [1.27, -0.18],
    [1.28, -0.14],
    [1.28, -0.07],
    [0, -0.07],
  ]);
  layer(0xe9aa55, [
    [1.24, -0.173],
    [1.308, -0.145],
    [1.32, -0.114],
    [1.32, -0.064],
    [1.3, -0.04],
    [0, -0.04],
  ]);
  layer(0xe7c397, [
    [1.27, -0.1],
    [1.315, -0.075],
    [1.325, -0.052],
    [1.307, -0.021],
    [1.263, 0],
    [0, 0],
  ]);
  const stitch = new T.Line(
    new T.BufferGeometry().setFromPoints(
      Array.from({ length: 193 }, (_, i) => {
        const a = (i * Math.PI) / 96;
        return new T.Vector3(1.205 * Math.sin(a), 0.005, 1.205 * Math.cos(a));
      }),
    ),
    new T.LineDashedMaterial({
      color: 0xd59b5b,
      dashSize: 0.075,
      gapSize: 0.049,
    }),
  );
  stitch.computeLineDistances();
  stand.add(stitch);
}

function contactShadow() {
  const shade = document.createElement("canvas");
  shade.width = shade.height = 128;
  const ctx = shade.getContext("2d")!,
    g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "#56311aca");
  g.addColorStop(0.48, "#85482e63");
  g.addColorStop(1, "#6a462000");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const mat = new T.MeshBasicMaterial({
    map: new T.CanvasTexture(shade),
    transparent: true,
    depthWrite: false,
  });
  const shadow = new T.Mesh(new T.PlaneGeometry(1.98, 1.23), mat);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.008;
  return shadow;
}

export function showcase(canvas: HTMLCanvasElement) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(30, 1, 0.1, 30);
  const key = new T.DirectionalLight(0xffedd9, 2.26);
  key.position.set(-4, 7, 4.5);
  const rim = new T.DirectionalLight(0xffe8b6, 2.25);
  rim.position.set(3, 4, -3);
  scene.add(key, rim, new T.HemisphereLight(0xfff7f4, 0xffe7d9, 1.7));
  const stand = new T.Group(),
    shadow = contactShadow(),
    pivot = new T.Group();
  plinth(stand);
  scene.add(stand, shadow, pivot);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const feet = new T.Group();
  for (const side of [-1, 1]) {
    const contact = shadow.clone();
    contact.position.set(0.24 * side, 0.012, 0.04);
    contact.scale.set(0.35, 0.46, 1);
    feet.add(contact);
  }
  const pose = new Pose();
  let rig: Friend | undefined, model: ItemPreview | undefined;
  let time = 0,
    yaw = 0,
    tilt = 0,
    pitch = 0,
    weapon = false,
    zoom = 1,
    angle = 0,
    scale = 1;
  const points = new Map<number, [number, number]>();
  function distance() {
    const [a, b] = Array.from(points.values());
    return Math.max(1, Math.hypot(a[0] - b[0], a[1] - b[1]));
  }
  function magnify(by: number) {
    zoom = T.MathUtils.clamp(zoom * by, 0.78, 2.05);
  }
  function rotate(dx: number, dy: number) {
    yaw += dx;
    if (weapon)
      pitch = T.MathUtils.clamp(pitch + dy, -Math.PI / 2, Math.PI / 2);
  }
  canvas.onpointerdown = (e) => {
    if (e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    points.set(e.pointerId, [e.clientX, e.clientY]);
  };
  canvas.onpointermove = (e) => {
    const old = points.get(e.pointerId);
    if (!old) return;
    const before = points.size === 2 ? distance() : 0;
    points.set(e.pointerId, [e.clientX, e.clientY]);
    if (before) magnify(distance() / before);
    else
      rotate(
        ((e.clientX - old[0]) * Math.PI * 2) /
          Math.max(180, canvas.clientWidth),
        ((e.clientY - old[1]) * Math.PI) / Math.max(180, canvas.clientHeight),
      );
  };
  canvas.onlostpointercapture = (e) => points.delete(e.pointerId);
  canvas.onwheel = (e) => {
    e.preventDefault();
    magnify(Math.exp(-e.deltaY * 0.0014 * wheelSpeed()));
  };
  function reset() {
    yaw = pitch = 0;
    zoom = 1;
  }
  function clear() {
    model?.dispose?.();
    model = undefined;
    rig = undefined;
    pivot.clear();
    points.clear();
    reset();
    time = 0;
    angle = tilt = 0;
    scale = 1;
  }
  function preview(
    item: Friend | ItemPreview,
    mode: "item" | "character" | "weapon" = "item",
  ) {
    clear();
    stand.visible = mode !== "character";
    weapon = mode === "weapon";
    if (!reduced.matches) {
      canvas.getAnimations().forEach((a) => a.cancel());
      canvas.animate(
        [
          { opacity: 0.48, transform: "translateY(5px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 170, easing: "ease-out" },
      );
    }
    if (!("spec" in item)) {
      model = item;
      pivot.add(item.root);
      shadow.material.opacity = item.shadow ?? 1;
    } else {
      rig = item;
      pivot.add(item.root, feet);
      shadow.material.opacity = 1;
    }
  }
  function tick(dt: number) {
    if (!pivot.children.length) return;
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    const density = Math.min(devicePixelRatio, 2);
    if (
      canvas.width !== Math.floor(w * density) ||
      canvas.height !== Math.floor(h * density)
    )
      renderer.setDrawingBufferSize(w, h, density);
    time += dt;
    const t = reduced.matches ? 1 : time + 0.66;
    if (rig)
      pose.update(
        rig,
        t,
        dt,
        0,
        false,
        !reduced.matches && (time + 1.2) % 8 < 1.06,
        0,
        0,
      );
    model?.tick?.(t);
    if (model && weapon) {
      // The display root is centred on the weapon, unlike the floor-level pivot.
      tilt = reduced.matches ? pitch : T.MathUtils.damp(tilt, pitch, 18, dt);
      model.root.rotation.x = tilt;
    }
    pivot.position.y = Math.sin(t * 2.4) * (model?.bob ?? 0);
    angle = reduced.matches ? yaw : T.MathUtils.damp(angle, yaw, 18, dt);
    scale = reduced.matches ? zoom : T.MathUtils.damp(scale, zoom, 15, dt);
    pivot.rotation.y = angle + (model?.yaw ?? 0) + 0.055 * Math.sin(t * 1.08);
    camera.aspect = w / h;
    // Without the item stand, centre the plush between its ears and paws.
    const frame = stand.visible
      ? Math.max(3.77, 3.11 / camera.aspect)
      : Math.max(3.35, 3.22 / camera.aspect);
    const focus =
      (stand.visible ? 1.12 : 1.38) +
      (rig ? 0.69 : 0.13) * Math.max(scale - 1, 0);
    camera.position.set(0, focus + 1.22, 7.65);
    camera.lookAt(0, focus, 0);
    camera.fov = T.MathUtils.radToDeg(
      2 * Math.atan(frame / (2 * 7.65 * scale)),
    );
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }
  return {
    preview,
    tick,
    clear,
    reset,
    magnify,
    rotate,
  };
}
