import { MathUtils, Vector3, type PerspectiveCamera, type Scene } from "three";
import { firstMorning, openEyes } from "../animation/firstMorning";
import type { Actor } from "../characters/controller";
import type { Orbit } from "../camera/orbit";
import { cottages } from "../world/regions/honey-bay/plan";
import { namePrompt } from "./namePrompt";

const { lerp, smoothstep, damp } = MathUtils;

type Phase = "title" | "choose" | "dive" | "eyes" | "name" | "wake";
const lookSeconds = 3.7;

export function newGameSequence(
  root: HTMLElement,
  actors: Actor[],
  scene: Scene,
  camera: PerspectiveCamera,
  orbit: Orbit,
  prepare: (i: number) => void,
  saveNewGame: () => void,
  finish: () => void,
  reduced: MediaQueryList,
) {
  const picker = document.createElement("section");
  picker.id = "protagonist";
  picker.hidden = true;
  picker.setAttribute("aria-labelledby", "pick-title");
  picker.innerHTML =
    '<h2 id="pick-title">選擇主人公</h2><div></div><button type="button" class="pick-back">‹　返回</button>';
  const shade = document.createElement("div");
  shade.className = "story-shade";
  const skip = document.createElement("button");
  skip.type = "button";
  skip.title = "按 Options 或 Esc 鍵略過動畫";
  skip.innerHTML = `略過<svg viewBox="0 0 18 26" aria-label="Options" role="img">
    <rect x="1" y="1" width="16" height="24" rx="8" fill="currentColor"/>
    <path d="M5.5 9.5h7M5.5 13h7M5.5 16.5h7" fill="none" stroke="#4b3a2a" stroke-width="2" stroke-linecap="round"/>
  </svg>`;
  skip.className = "story-skip";
  skip.hidden = true;
  root.append(picker, shade, skip);
  const askName = namePrompt(root, (name) => {
    if (phase !== "name") return;
    actors[selected].nickname = name;
    saveNewGame();
    phase = "wake";
    root.dataset.phase = phase;
    elapsed = 0;
    skip.hidden = false;
  });
  const nav = root.querySelector("nav")!;
  const back = picker.querySelector("button")!;
  const order = actors
    .map((_, i) => i)
    .sort((a, b) => actors[a].pos.x - actors[b].pos.x);
  let phase: Phase = "title",
    selected = 0,
    elapsed = 0,
    approach = 0,
    pan = 0,
    nextWave = 0;
  let faceHeight = 1.83;
  const attention = actors.map(() => 0);
  let morning: ReturnType<typeof firstMorning> | undefined;
  const point = new Vector3(),
    aim = new Vector3(),
    eye = new Vector3();
  const origin = new Vector3(),
    direction = new Vector3();
  let launchFov = 31,
    shiftX = 0,
    shiftY = 0;
  const forward = new Vector3();
  function preview(i: number) {
    if (phase !== "choose" || selected === i) return;
    actors[selected].wave = 0;
    selected = i;
    nextWave = 0;
    mark();
  }
  const choices = actors.map((a, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", a.model.spec.name);
    picker.querySelector("div")!.append(button);
    button.onpointermove = (e) => {
      if (e.pointerType !== "touch") preview(i);
    };
    button.onpointerdown = (e) => {
      if (e.pointerType === "touch") {
        preview(i);
      }
    };
    button.onfocus = () => preview(i);
    button.onclick = () => choose(i);
    return button;
  });
  function mark() {
    choices.forEach((b, i) =>
      b.setAttribute("aria-pressed", String(i === selected)),
    );
  }
  function show() {
    phase = "choose";
    root.dataset.phase = phase;
    nav.inert = true;
    picker.style.opacity = "0";
    picker.style.pointerEvents = "none";
    picker.hidden = false;
    elapsed = 0;
    selected = 0;
    nextWave = 0;
    actors.forEach((a) => (a.wave = 0));
    mark();
    choices[selected].focus({ preventScroll: true });
  }
  function cancel() {
    phase = "title";
    picker.hidden = true;
    root.removeAttribute("data-phase");
    selected = 0;
    nav.inert = false;
    actors.forEach((a) => (a.wave = 0));
    (
      root.querySelector<HTMLButtonElement>("#new-game") ??
      root.querySelector<HTMLButtonElement>("#play")!
    ).focus();
  }
  back.onclick = cancel;
  function choose(i: number) {
    if (phase !== "choose" || approach < 0.85) return;
    preview(i);
    phase = "dive";
    root.dataset.phase = phase;
    elapsed = 0;
    origin.copy(camera.position);
    camera.getWorldDirection(direction);
    launchFov = camera.fov;
    shiftX = camera.view!.offsetX / camera.aspect;
    shiftY = camera.view!.offsetY;
    root.style.setProperty("--depart", "1");
    picker.hidden = true;
    skip.hidden = false;
    actors.forEach((a) => (a.wave = 0));
  }
  let skipping = false;
  skip.onclick = () => {
    skipping = true;
  };
  function key(e: KeyboardEvent) {
    if (phase === "title") return false;
    // Let the browser handle text entry, IME composition and the confirm button.
    if (phase === "name" || e.code === "Tab") return true;
    e.preventDefault();
    if (phase !== "choose") {
      if (
        !e.repeat &&
        (e.code === "Escape" || e.code === "Space" || e.key === "Enter")
      )
        skipping = true;
      return true;
    }
    if (e.code === "Escape") cancel();
    else if (e.code === "ArrowLeft" || e.code === "ArrowRight") {
      const index =
        (order.indexOf(selected) +
          (e.code === "ArrowRight" ? 1 : -1) +
          order.length) %
        order.length;
      preview(order[index]);
      choices[selected].focus({ preventScroll: true });
    } else if (!e.repeat && (e.code === "Space" || e.key === "Enter")) {
      if (document.activeElement === back) cancel();
      else choose(selected);
    }
    return true;
  }
  function frameGroup(
    time: number,
    dt: number,
    step: number,
    wide: boolean,
    titleHalf: number,
  ) {
    const picking = phase === "choose";
    approach = MathUtils.clamp(
      approach + ((picking ? 1 : -1) * step) / (reduced.matches ? 0.12 : 1.05),
      0,
      1,
    );
    const k = smoothstep(approach, 0, 1);
    const aspect = camera.aspect;
    const drift = reduced.matches ? 0 : Math.sin(time * 0.23) * 0.21;
    const target = actors[selected];
    if (picking && elapsed >= nextWave) {
      target.wave = 1.65;
      nextWave = elapsed + 2.75;
    }
    const targetX = picking ? target.pos.x : 0;
    pan = damp(pan, targetX, 6, step);
    if (Math.abs(pan - targetX) < 0.006) pan = targetX;
    const cameraX = drift * (1 - k) + pan * 0.65 * k;
    actors.forEach((a, i) => {
      a.tick(time + 0.45 + i * 0.56, dt);
      const focus = (attention[i] = damp(
        attention[i],
        picking && i === selected ? k : 0,
        10,
        step,
      ));
      if (focus > 0.001) {
        a.model.head.rotation.y = lerp(
          a.model.head.rotation.y,
          Math.atan2(cameraX - a.pos.x, 8) - a.model.root.rotation.y,
          focus * 0.85,
        );
        a.model.head.rotation.x -= 0.07 * focus;
      }
    });
    faceHeight = damp(
      faceHeight,
      target.model.spec.headHeight * target.model.root.scale.y,
      6,
      step,
    );
    const distance = 8.55;
    const room = Math.max(2.17, (3.63 + 0.19 * Math.abs(pan)) / aspect);
    const half = lerp(titleHalf, room / distance, k);
    camera.fov = MathUtils.radToDeg(2 * Math.atan(half));
    camera.position.set(
      cameraX,
      lerp(wide ? 3.57 : 2.78, 2.36, k),
      lerp(11.75, distance, k),
    );
    camera.lookAt(pan * k, lerp(1.63, faceHeight, k), 0.32 * k);
    camera.updateMatrixWorld();
    // Turn toward the chosen face but keep the other two within pointing distance.
    camera.clearViewOffset();
    point.set(0, 1.43, 0.32).project(camera);
    camera.setViewOffset(
      aspect,
      1,
      lerp(
        wide ? -0.202 * aspect : 0,
        point.x * aspect * 0.5 + (pan * (wide ? 0.2 : 0.14)) / (2 * room),
        k,
      ),
      lerp(wide ? -0.038 : 0.096, -point.y * 0.5, k),
      aspect,
      1,
    );
    root.style.setProperty("--depart", String(k));
    if (!picking) return;
    picker.style.opacity = String(smoothstep(k, 0.56, 0.98));
    picker.style.pointerEvents = approach >= 0.85 ? "auto" : "none";
    // Project each plush onto its own transparent hit area.
    choices.forEach((button, i) => {
      const actor = actors[i];
      point.copy(actor.pos).project(camera);
      const foot = (1 - point.y) * 0.5;
      const x = (1 + point.x) * 0.5;
      point.copy(actor.pos);
      point.y += actor.model.root.scale.x * 2.84;
      point.project(camera);
      const top = (1 - point.y) * 0.5;
      const width = Math.min(
        0.97 / actors.length,
        ((foot - top) * 0.69) / aspect,
      );
      button.style.left = 100 * (x - width / 2) + "%";
      button.style.top = 100 * top + "%";
      button.style.width = 100 * width + "%";
      button.style.height = 100 * (foot - top) + "%";
    });
  }
  function dive(time: number, dt: number) {
    const a = actors[selected];
    const k = reduced.matches ? 1 : Math.min(1, elapsed / 2.12);
    a.tick(time, dt);
    openEyes(a, 1);
    // Track the real eye through head motion. Exponential dolly keeps the
    // last few centimetres of the approach visible at screen scale.
    const pupil = a.model.eyes[1];
    pupil.getWorldPosition(eye);
    const start = origin.distanceTo(eye);
    const distance = start * Math.pow(0.085 / start, k * k * (2 - k));
    aim
      .copy(origin)
      .addScaledVector(direction, start)
      .lerp(eye, smoothstep(k, 0, 0.44));
    point.copy(origin).sub(eye).normalize();
    point
      .lerp(pupil.getWorldDirection(forward), smoothstep(k, 0.2, 0.93))
      .normalize();
    camera.position.copy(eye).addScaledVector(point, distance);
    const offset = 1 - smoothstep(k, 0, 0.42);
    camera.setViewOffset(
      camera.aspect,
      1,
      shiftX * camera.aspect * offset,
      shiftY * offset,
      camera.aspect,
      1,
    );
    camera.fov = lerp(launchFov, 28, smoothstep(k, 0, 0.62));
    camera.near = 0.006;
    camera.updateProjectionMatrix();
    camera.lookAt(aim);
    shade.style.opacity = String(smoothstep(k, 0.84, 0.986));
    if (k < 1 && !skipping) return;
    camera.clearViewOffset();
    prepare(selected);
    const home = cottages.find((h) => h.owner === a.model.spec.id);
    if (!home) {
      saveNewGame();
      finish();
      return;
    }
    morning = firstMorning(a, home, scene, orbit);
    phase = "eyes";
    root.dataset.phase = phase;
    elapsed = 0;
  }
  function eyelids(open: number, blur: number) {
    shade.classList.add("first-look");
    shade.style.opacity = "1";
    shade.style.setProperty("--open", String(open));
    shade.style.setProperty("--blur", blur + "px");
  }
  function inBed(time: number, dt: number) {
    if (!morning) return;
    if (phase === "eyes") {
      if (skipping) elapsed = lookSeconds;
      const open =
        0.61 *
          (smoothstep(elapsed, 0.12, 0.88) - smoothstep(elapsed, 0.94, 1.14)) +
        smoothstep(elapsed, 1.23, 1.77);
      eyelids(
        open,
        reduced.matches ? 0 : 9 * (1 - smoothstep(elapsed, 0.38, 1.99)),
      );
      if (elapsed >= lookSeconds) {
        // Skipping the camera move must never skip naming or replace a save.
        skipping = false;
        phase = "name";
        root.dataset.phase = phase;
        skip.hidden = true;
        askName();
      }
    }
    // Close the lids before cutting back to the outside view.
    if (phase !== "wake" || (!skipping && elapsed < 0.26)) {
      if (phase === "wake") eyelids(1 - smoothstep(elapsed, 0, 0.21), 0);
      morning.look(
        camera,
        time,
        phase === "eyes" ? elapsed : lookSeconds,
        dt,
        reduced.matches,
      );
      return;
    }
    shade.classList.remove("first-look");
    const t = skipping ? 10 : elapsed - 0.26;
    shade.style.opacity = String(1 - smoothstep(t, 0, 0.3));
    if (morning.wake(camera, time, t, dt)) finish();
  }
  return {
    show,
    key,
    get inRoom() {
      return !!morning;
    },
    get atTitle() {
      return phase === "title";
    },
    animate(
      time: number,
      dt: number,
      step: number,
      wide: boolean,
      titleHalf: number,
    ) {
      elapsed += step;
      if (phase === "title" || phase === "choose") {
        frameGroup(time, dt, step, wide, titleHalf);
        return;
      }
      if (phase === "dive") dive(time, dt);
      inBed(time, dt);
    },
  };
}
