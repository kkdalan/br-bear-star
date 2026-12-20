import { cottages } from "../world/regions/honey-bay/plan";
import { doorX } from "../world/buildings/plan";
import { worldScale } from "../config/settings";
import { portraitLayout } from "../characters/portrait";
import { MathUtils, PerspectiveCamera, type Object3D } from "three";
import type { Actor } from "../characters/controller";
import { currentLayout, keyLabel } from "../input/layout";
import { hasSave } from "../save/state";
import "./welcome.css";

export function welcome(
  actors: Actor[],
  scenery: Object3D[],
  settings: () => void,
  start: (protagonist?: number) => void,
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
  const hidden = scenery.filter(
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
    const layout = currentLayout;
    root.querySelector("#move-keys")!.textContent =
      layout.id === "wasd" ? " WASD 或方向鍵" : "方向鍵";
    root.querySelector("#action-keys")!.textContent = [
      keyLabel(layout.jump) + " 跳躍",
      keyLabel(layout.sit) + " 休息",
      keyLabel(layout.wave) + " 揮手",
      keyLabel(layout.eat) + " 吃東西",
    ].join("　");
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
    if (play.disabled) return;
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
      (e.code === "ArrowLeft" ? cancel : confirm).focus();
    }
    if (e.repeat && (e.key === "Enter" || e.code === "Space"))
      e.preventDefault();
  };
  const picker = document.createElement("dialog");
  picker.id = "protagonist";
  picker.setAttribute("aria-labelledby", "pick-title");
  picker.innerHTML =
    '<h2 id="pick-title">選擇主人公</h2><p>想從誰的家門口出發？</p><div></div><button type="button">返回</button>';
  root.append(picker);
  picker.querySelector("button")!.onclick = () => picker.close();
  const choices = actors.map(({ model: { spec } }, i) => {
    const button = document.createElement("button");
    const neighbourhood: Record<string, string> = {
      bear: "東北・練武場",
      cat: "西側・咖啡廳",
      dog: "南側・書店",
    };
    button.innerHTML = `<svg viewBox="0 0 40 40" aria-hidden="true">${spec.portrait}</svg><strong>${spec.name}</strong><small>${neighbourhood[spec.id] ?? "蜜灣小鎮"}</small>`;
    button.onclick = () => {
      picker.close();
      enter(i);
    };
    picker.querySelector("div")!.append(button);
    return button;
  });
  picker.onkeydown = (e) => {
    e.stopPropagation();
    const i = choices.findIndex((b) => b === document.activeElement);
    if (e.code === "ArrowRight" || e.code === "ArrowLeft") {
      e.preventDefault();
      choices[
        (i + (e.code === "ArrowRight" ? 1 : -1) + choices.length) %
          choices.length
      ].focus();
    }
    if (e.repeat && (e.key === "Enter" || e.code === "Space"))
      e.preventDefault();
  };
  play.onclick = () => (hasSave(actors) ? enter() : picker.showModal());
  confirm.onclick = () => {
    restart.close();
    picker.showModal();
  };
  function enter(protagonist?: number) {
    window.removeEventListener("keydown", navigate, true);
    for (const prop of hidden) prop.visible = true;
    for (const a of actors) {
      const [x, z] = a.model.spec.spawn;
      const house = cottages.find((h) => h.owner === a.model.spec.id);
      if (house) a.pos.set(house.x + doorX, 0, house.z + 4.65);
      else a.pos.set(x, 0, z);
      a.model.root.scale.setScalar(a.model.spec.scale * worldScale);
      a.model.root.rotation.y = 0;
      a.wave = a.pose.wave = 0;
    }
    root.remove();
    document.body.classList.remove("opening");
    start(protagonist);
  }

  let landscape = false;
  let nextWave = 0,
    turn = 0;
  return {
    camera,
    get open() {
      return root.isConnected;
    },
    resize(aspect: number) {
      // Shift the projection, rather than turning the characters away from the viewer.
      // Wide screens reserve the left side for the menu. Portraits reserve the bottom.
      landscape = aspect > 1.2;
      const halfHeight = landscape
        ? Math.max(0.25, 0.525 / aspect)
        : Math.max(0.355, 0.325 / aspect);
      camera.fov = MathUtils.radToDeg(2 * Math.atan(halfHeight));
      camera.setViewOffset(
        aspect,
        1,
        landscape ? -0.202 * aspect : 0,
        landscape ? -0.038 : 0.096,
        aspect,
        1,
      );
    },
    animate(t: number, dt: number) {
      const drift = reduced.matches ? 0 : Math.sin(t * 0.23) * 0.21;
      camera.position.set(drift, landscape ? 3.57 : 2.78, 11.75);
      camera.lookAt(0, 1.63, 0);
      if (!reduced.matches && t >= nextWave && actors.length) {
        actors[turn++ % actors.length].wave = 1.65;
        nextWave = t + 5.5;
      }
      actors.forEach((a, i) => a.tick(t + 0.45 + i * 0.56, dt));
    },
    ready() {
      if (!play.disabled) return;
      document.body.classList.remove("loading");
      const saved = hasSave(actors);
      play.querySelector("span")!.textContent = saved ? "繼續遊戲" : "開始遊戲";
      if (saved) menu.splice(1, 0, newGame);
      else newGame.remove();
      for (const button of menu) button.disabled = false;
    },
  };
}
