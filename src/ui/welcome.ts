import { cottages } from "../world/regions/honey-bay/plan";
import { doorX } from "../world/buildings/plan";
import { worldScale } from "../config/settings";
import { portraitLayout } from "../characters/portrait";
import { PerspectiveCamera, type Scene } from "three";
import type { Orbit } from "../camera/orbit";
import { newGameSequence } from "./newGame";
import { bedX, bedZ } from "../world/buildings/bed";
import type { Actor } from "../characters/controller";
import { controlGuide } from "./controlGuide";
import { hasSave } from "../save/state";
import "./welcome.css";

export function welcome(
  actors: Actor[],
  scene: Scene,
  orbit: Orbit,
  settings: () => void,
  start: (protagonist?: number) => void,
  saveNewGame: () => void,
) {
  const root = document.querySelector<HTMLElement>("#welcome")!;
  const play = root.querySelector<HTMLButtonElement>("#play")!;
  const help = root.querySelector<HTMLButtonElement>("#guide-button")!;
  const system = root.querySelector<HTMLButtonElement>("#system-settings")!;
  const guide = root.querySelector<HTMLDialogElement>("#guide")!;
  const newGame = root.querySelector<HTMLButtonElement>("#new-game")!;
  const restart = root.querySelector<HTMLDialogElement>("#restart")!;
  const cancel = restart.querySelector<HTMLButtonElement>("#restart-cancel")!;
  const confirm = restart.querySelector<HTMLButtonElement>("#restart-confirm")!;
  const menu = [play, help, system];
  const camera = new PerspectiveCamera(31, 1, 0.05, 440);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  // Leave space between the lettering, the lighthouse and the friends' ears.
  const hidden = scene.children.filter(
    (o) => o.visible && (o.name === "building" || o.name === "parasol"),
  );
  for (const prop of hidden) prop.visible = false;
  // Pose the actual models for the group portrait. The save is only applied on entry.
  const layout = portraitLayout(actors.length);
  actors.forEach((actor, i) => {
    const pose = layout[i];
    actor.pos.set(pose.x, 0, pose.z);
    actor.model.root.rotation.y = pose.yaw;
    actor.model.root.scale.setScalar(actor.model.spec.scale * pose.scale);
  });

  help.onclick = () => {
    const content = guide.querySelector<HTMLElement>(".guide-scroll")!;
    content.innerHTML = controlGuide();
    content.scrollTop = 0;
    guide.showModal();
  };
  guide.querySelector("button")!.onclick = () => guide.close();
  guide.onclick = (e) => {
    if (e.target === guide) guide.close();
  };
  system.onclick = settings;

  // Arrow keys navigate the title. Leave focus traversal and dialog keys native.
  function navigate(e: KeyboardEvent) {
    if (
      e.altKey ||
      e.metaKey ||
      e.ctrlKey ||
      document.querySelector("dialog[open]")
    )
      return;
    e.stopImmediatePropagation();
    if (play.disabled || story.key(e)) return;
    const index = menu.findIndex((b) => b === document.activeElement);
    const current = Math.max(0, index);
    if (["ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown"].includes(e.code)) {
      e.preventDefault();
      const step = e.code === "ArrowLeft" || e.code === "ArrowUp" ? -1 : 1;
      menu[(current + step + menu.length) % menu.length].focus();
    } else if (e.key === "Enter" || e.code === "Space") {
      e.preventDefault();
      if (!e.repeat) menu[current].click();
    }
  }
  window.addEventListener("keydown", navigate, true);
  guide.onkeydown = (e) => e.stopPropagation();
  newGame.onclick = () => restart.showModal();
  cancel.onclick = () => restart.close();
  restart.onclick = (e) => {
    if (e.target === restart) restart.close();
  };
  restart.onkeydown = (e) => {
    e.stopPropagation();
    if (e.code === "ArrowLeft" || e.code === "ArrowRight") {
      e.preventDefault();
      (e.code === "ArrowLeft" ? confirm : cancel).focus();
    }
    if (e.repeat && (e.key === "Enter" || e.code === "Space"))
      e.preventDefault();
  };
  const story = newGameSequence(
    root,
    actors,
    scene,
    camera,
    orbit,
    prepare,
    saveNewGame,
    finish,
    reduced,
  );
  play.onclick = () => {
    if (!hasSave(actors)) return story.show();
    prepare();
    finish();
  };
  confirm.onclick = () => {
    restart.close();
    story.show();
  };
  function prepare(protagonist?: number) {
    for (const prop of hidden) prop.visible = true;
    for (const [i, a] of actors.entries()) {
      const [x, z] = a.model.spec.spawn;
      const house = cottages.find((h) => h.owner === a.model.spec.id);
      if (house && i === protagonist)
        a.pos.set(house.x + bedX + 1.93, 0, house.z + bedZ + 0.38);
      else if (house) a.pos.set(house.x + doorX, 0, house.z + 4.65);
      else a.pos.set(x, 0, z);
      a.model.root.scale.setScalar(a.model.spec.scale * worldScale);
      a.model.root.rotation.y = 0;
      a.wave = a.pose.wave = 0;
    }
    start(protagonist);
  }
  function finish() {
    window.removeEventListener("keydown", navigate, true);
    if (story.inRoom) document.body.classList.add("first-morning");
    root.remove();
    document.body.classList.remove("opening");
  }

  let landscape = false,
    halfHeight = 0.25;
  let nextWave = 0,
    turn = 0;
  return {
    camera,
    get inRoom() {
      return story.inRoom;
    },
    get open() {
      return root.isConnected;
    },
    resize(aspect: number) {
      // Shift the projection, rather than turning the characters away from the viewer.
      // Wide screens reserve the left side for the menu. Portraits reserve the bottom.
      landscape = aspect > 1.2;
      camera.aspect = aspect;
      halfHeight = landscape
        ? Math.max(0.25, 0.525 / aspect)
        : Math.max(0.355, 0.325 / aspect);
    },
    animate(t: number, dt: number, elapsed: number) {
      if (story.atTitle && !reduced.matches && t >= nextWave && actors.length) {
        actors[turn++ % actors.length].wave = 1.65;
        nextWave = t + 5.5;
      }
      story.animate(t, dt, elapsed, landscape, halfHeight);
    },
    ready() {
      if (!play.disabled) return;
      document.body.classList.remove("loading");
      const saved = hasSave(actors);
      play.querySelector("span")!.textContent = saved ? "繼續遊戲" : "開始遊戲";
      if (saved) menu.splice(1, 0, newGame);
      else newGame.remove();
      for (const button of menu) {
        button.disabled = false;
        // A stationary pointer must not keep the old selection highlighted.
        button.onpointermove = (event) => {
          if (
            event.pointerType === "mouse" &&
            document.activeElement !== button
          )
            button.focus({ preventScroll: true });
        };
      }
    },
  };
}
