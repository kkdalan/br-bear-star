import * as T from "three";
import { ninjaBunny } from "../../../characters/bunny";
import { audio } from "../../../audio/gameAudio";
import { group } from "../../../core/shapes";
import { boughs } from "../../botany/gnarled";
import { growTree } from "../../botany/canopy";
import { textures } from "../../../render/surfaces";
import { heightAt } from "../../layout";
import { yard } from "../../royalRoad";
import { speedLines } from "./speedLines";
import { moonrise } from "./moonrise";
import { carrotVolley } from "./carrots";
import type { swarm } from "./swarm";

const { smoothstep: rise, lerp } = T.MathUtils;
const V = T.Vector3;
const left = new V(-4.61, 4.142, -3.46),
  right = new V(4.61, 4.142, -3.46);
const perch = new V(-4.26, 9.296, -2.35),
  moonEye = new V(-0.94, 1.53, 7.05);
// Compress only the airborne volley. Keep the two close-ups and the
// dialogue at their original pace.
const volleyGain = 1.5;
export const rescueEnd = 24.05 - volleyGain;
const vanishAt = 18.31;

// Each two-second approach consumes a quarter second of action. Integrate a
// linear speed ramp at each end so dropped frames cannot move the impact.
export function rescueTime(elapsed: number) {
  function stretch(start: number) {
    const x = elapsed - start,
      r = 0.1;
    if (x <= -r) return 0;
    if (x < r) return (x + r) ** 2 / (4 * r);
    if (x < 2 - r) return x;
    if (x < 2 + r) return 2 - (2 + r - x) ** 2 / (4 * r);
    return 2;
  }
  return (
    elapsed -
    0.875 * (stretch(0.75) + stretch(4.5)) +
    volleyGain * rise(elapsed, 9.2, 15.32)
  );
}
function buildRescue() {
  const stage = new T.Group();
  const bunny = ninjaBunny();
  stage.add(bunny.root);
  bunny.root.rotation.order = "YXZ";
  const moon = moonrise(stage, perch, moonEye);
  const wind = speedLines(stage);
  // Backlight the final silhouette, leaving a thin silver edge.
  const outline = new T.ShaderMaterial({
    vertexShader: `varying float edge;
    void main(){
      vec4 p=modelViewMatrix*vec4(position,1.);
      edge=pow(1.-abs(dot(normalize(normalMatrix*normal),normalize(-p.xyz))),3.);
      gl_Position=projectionMatrix*p;
    }`,
    fragmentShader: `varying float edge;
    void main(){
      gl_FragColor=vec4(vec3(.006,.007,.022)+vec3(.092,.135,.26)*edge,1.);
      #include <colorspace_fragment>
    }`,
  });
  const materials = new Map<T.Mesh, T.Material | T.Material[]>();
  bunny.root.traverse((m) => {
    if (m instanceof T.Mesh && !(m instanceof T.InstancedMesh))
      materials.set(m, m.material);
  });
  let hidden = false;
  const volley = carrotVolley(stage, bunny.emitter);
  const key = new T.PointLight(0xffdfcc, 0, 6);
  const rim = new T.PointLight(0xb9d6ff, 0, 5);
  stage.add(key, rim);
  const bark = new T.MeshStandardMaterial({
    map: textures.bark,
    bumpMap: textures.bark,
    bumpScale: 0.024,
    color: 0xa07160,
  });
  let seed = 408;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const floor = (x: number, z: number) =>
    heightAt(yard.x + x, yard.z + z) - heightAt(yard.x, yard.z);
  for (const s of [-1, 1]) {
    const x = s * 8.7,
      z = -4.8;
    const base = group(stage, x, floor(x, z), z);
    growTree(base, "maple", 1.46, rand);
    const branches = boughs(stage, bark, rand);
    branches.grow(
      0.37,
      0.07,
      [x, 2.35, z],
      [s * 7.68, 3.42, -4.34],
      [s * 6.7, 3.79, -3.97],
      [s * 5.32, 3.95, -3.6],
      [s * 4.01, 4.02, -3.19],
      [s * 3.46, 4.055, -2.53],
    );
    branches.grow(
      0.19,
      0.015,
      [s * 7.68, 3.42, -4.34],
      [s * 7.4, 4.54, -4.67],
      [s * 7.82, 5.38, -4.99],
      [s * 7.33, 6.67, -5.77],
    );
    branches.grow(
      0.084,
      0.01,
      [s * 4.24, 4.05, -3.39],
      [s * 4.02, 3.94, -3.79],
      [s * 3.67, 4.14, -4.31],
    );
    if (s === -1) {
      // The last landing sits well above the rooftop and the lower boughs.
      branches.grow(
        0.32,
        0.017,
        [x, 5.12, z],
        [-8.4, 6.86, -4.57],
        [-7.95, 7.79, -4.08],
        [-6.55, 8.75, -3.65],
        [-5.32, 9.02, -2.86],
        [-4.26, 9.21, -2.35],
        [-2.49, 9.55, -2.54],
        [-2.13, 9.87, -2.31],
      );
      branches.grow(
        0.123,
        0.012,
        [-6.55, 8.75, -3.65],
        [-5.8, 8.86, -4.58],
        [-5.24, 9.24, -5.21],
        [-5.02, 9.78, -5.52],
      );
      branches.grow(
        0.077,
        0.012,
        [-4.26, 9.21, -2.35],
        [-3.18, 9.28, -1.99],
        [-2.48, 9.31, -1.77],
      );
      branches.grow(
        0.065,
        0.01,
        [-3.18, 9.28, -1.99],
        [-2.87, 9.69, -1.83],
        [-2.66, 9.88, -1.84],
      );
    }
    branches.finish();
  }
  const roof = new V(1, 5.119 + floor(2, -10), -9.84);
  // Last field shifts the apex. A late turn over the roof is followed by
  // a quick cut across the yard, then a longer arch above the party.
  type Hop = [number, number, T.Vector3, T.Vector3, number, number];
  const hops: Hop[] = [
    [0.59, 1.98, left, right, 3.3, 0],
    [5.44, 6.68, right, roof, 2.84, -0.16],
    [7.12, 8.37, roof, left, 2.61, 0.126],
    [8.42, 9.96, left, right, 3.55, -0.035],
    [10.54, 11.72, right, roof, 2.47, 0.095],
    [11.88, 13.16, roof, perch, 2.36, -0.062],
  ];
  function leap(out: T.Vector3, hop: Hop, age: number) {
    const [start, end, from, to, height, skew] = hop;
    const phase = Math.min(1, age / (end - start));
    // Fast push-off, hang for the throw, then accelerate into the landing.
    const x = 2 * (phase + skew * 4 * phase * (1 - phase)) - 1;
    const u = 0.5 + 0.5 * x * (0.235 + 0.765 * x * x);
    const air = 4 * u * (1 - u);
    out.lerpVectors(from, to, u);
    out.y += height * air;
    return air;
  }
  const pos = bunny.root.position;
  const focus = new V();
  function tick(
    t: number,
    dt: number,
    crowd: ReturnType<typeof swarm>["crowd"],
  ) {
    let air = 0,
      crouch = 0,
      spin = 0,
      bank = 0;
    pos.copy(left);
    wind.clear();
    for (const hop of hops) {
      const [start, end, from, to, , skew] = hop;
      if (t >= start && t - dt < start) audio.swing(0, 1);
      crouch +=
        rise(t, start - 0.23, start - 0.065) *
          (1 - rise(t, start - 0.065, start + 0.09)) +
        rise(t, end - 0.07, end + 0.052) *
          (1 - rise(t, end + 0.052, end + 0.28));
      if (t < start) break;
      const age = t - start,
        duration = end - start;
      air = leap(pos, hop, age);
      const direction = Math.sign(to.x - from.x);
      bank = direction * air;
      // Finish the tighter turns before releasing the mid-air shots.
      spin =
        direction *
        2 *
        Math.PI *
        rise(age / duration, 0.052, skew > 0 ? 0.478 : 0.766);
      if (t < end && start >= 5.44)
        wind.dash(age, duration, (out, a) => leap(out, hop, a));
    }
    const exitAge = t - vanishAt;
    if (exitAge >= 0 && exitAge < dt) audio.swing(0, 1);
    crouch += rise(exitAge, -0.16, -0.022);
    wind.vanish(exitAge, perch);
    const silhouette = t >= 11.88;
    if (hidden !== silhouette) {
      bunny.root.traverse((mesh) => {
        if (mesh instanceof T.InstancedMesh || mesh.name === "whisker")
          mesh.visible = !silhouette;
      });
      hidden = silhouette;
      for (const [mesh, original] of materials)
        mesh.material = hidden ? outline : original;
    }
    // Until the second explosion only show the missiles. The rig still
    // moves between launch sites, even while out of the shot.
    bunny.root.visible = t >= 5.04 && exitAge < 0;
    moon.update(t, exitAge);
    bunny.root.rotation.y =
      Math.atan2(-pos.x, -pos.z) + spin - 0.22 * rise(t, 13.16, 13.7);
    const cast = volley.cast(t);
    const gaze = rise(t, 13.08, 13.56) * (1 - rise(t, 18.06, 18.48));
    bunny.pose(t, air, crouch, cast, t > 13.96 && t < 16.9, bank, gaze);
    bunny.root.rotation.x = 0.039 * gaze;
    key.position.copy(pos).add(focus.set(0.32, 2.68, 2.47));
    rim.position.copy(pos).add(focus.set(-1.5, 2.2, -1.45));
    key.intensity = silhouette || !bunny.root.visible ? 0 : 7 + cast * 4;
    rim.intensity = silhouette || !bunny.root.visible ? 0 : 10;
    volley.tick(t, dt, crowd);
  }
  // Camera movement stays on the presentation clock during both time ramps.
  function frame(
    elapsed: number,
    cam: T.PerspectiveCamera,
    look: T.Vector3,
    bear: T.Vector3,
    hero: T.Vector3,
  ) {
    const eye = cam.position,
      t = rescueTime(elapsed);
    cam.userData.lunarCloseUp = moon.disc.visible;
    if (t < 3.75) {
      const second = t >= 1.98;
      const shot = volley.shots[second ? 2 : 0];
      const age = elapsed - (second ? 3.75 : 0);
      const push = rise(age, 0.54, 2.79);
      const kick = rise(age, 2.72, 3.21);
      const zoom = push - 0.54 * kick;
      const follow = 1 - rise(age, 2.55, 2.8);
      const approach = rise(age, 0.24, 0.69);
      look.copy(shot.to);
      if (age < 0.24) look.set(second ? -5.7 : 1.2, 0.6, second ? -0.47 : 4.28);
      if (approach < 1)
        look.lerp(second ? right : left, (1 - approach) * 0.405);
      if (follow > 0 && approach > 0)
        look.lerp(shot.root.position, follow * approach * (0.94 - 0.48 * push));
      look.y += 0.18 + 0.22 * kick + 0.64 * (1 - approach);
      if (second) {
        eye
          .copy(look)
          .add(
            focus.set(
              1.65 - 0.44 * zoom,
              3.35 - zoom * 1.59,
              -6.46 + zoom * 3.16,
            ),
          );
      } else {
        eye
          .copy(look)
          .add(
            focus.set(
              6.55 - zoom * 3.14,
              2.63 - zoom * 1.22,
              -0.93 + zoom * 0.6,
            ),
          );
      }
      const shake =
        Math.sin(72 * age) * 0.047 * Math.exp(-6 * Math.abs(age - 2.79));
      eye.y += shake;
      cam.fov = lerp(54, 32, zoom);
    } else if (t < 5.04) {
      const n = rise(t, 3.75, 5.04);
      eye.copy(bear).add(focus.set(0.51 - 0.97 * n, 1.68, 3.17 - 0.63 * n));
      look.copy(bear);
      look.y += 1.16;
      cam.fov = 43;
    } else if (t < 5.7) {
      const n = rise(t, 5.04, 5.7);
      eye.set(-1.72 - 0.72 * n, 5.52, -2.27 + n);
      look.copy(pos);
      look.y += 1.354;
      cam.fov = 29 + 7 * n;
    } else if (t < 11.88) {
      // Let the rabbit cross the frame. Pull back as the barrage sweeps
      // from the far wall to the scorpions on the near side of the yard.
      const n = rise(t, 5.7, 11.88);
      const pull = rise(t, 5.7, 6.18);
      const wide = rise(t, 8.04, 9.07);
      eye.set(
        3.25 - 6.1 * n,
        5.4 + 2.15 * pull + 2.35 * wide,
        5.7 + 2.35 * pull + 4.41 * wide,
      );
      look.set(
        pos.x * (0.46 - 0.25 * wide),
        1.08 + pos.y * (0.66 - 0.434 * pull) + pull * 1.97,
        -3.68 + wide * 2.86,
      );
      cam.fov = 47 + 6 * pull + 4 * wide;
    } else if (t < 13.32) {
      eye.set(2.1, 8.1, 8.9);
      look.set(-1, 0.84, -1);
      cam.fov = 56;
    } else if (t >= 17.08 && t < 18.08) {
      eye.copy(hero).add(focus.set(-1.92, 2.71, -2.23));
      look.copy(hero);
      look.y += 1.16;
      cam.fov = 42;
    } else {
      eye.copy(moonEye);
      const n = rise(t, 13.32, 17.08);
      look.copy(perch);
      const kick = t - vanishAt;
      look.y +=
        0.9 +
        0.32 * n +
        0.34 * rise(kick, 0, 0.12) -
        0.23 * rise(kick, 0.12, 0.46);
      cam.fov = 31 - 7 * n + 2.7 * rise(kick, 0, 0.14);
    }
  }
  return { stage, tick, frame };
}
// Keep a single rig and effects pool between chapter replays, as with the scorpion meshes.
let scene: ReturnType<typeof buildRescue> | undefined;
export function rescueScene(arena: T.Group) {
  scene ??= buildRescue();
  arena.add(scene.stage);
  return scene;
}
export function rescueLine(elapsed: number, name: string) {
  const t = elapsed + volleyGain;
  if (t < 17.41) return "";
  if (t < 20.58) return "「你們沒事吧？小心點！」";
  if (t < 22.15) return name + "　「你是誰？」";
  return "";
}
