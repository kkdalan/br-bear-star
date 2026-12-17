import { MathUtils, PerspectiveCamera, type Object3D } from "three";
import type { Actor } from "../characters/controller";
import { currentLayout, keyLabel } from "../input/layout";
import { hasSave } from "../save/state";
import "./welcome.css";

export function welcome(
  actors: Actor[],
  scenery: Object3D[],
  settings: () => void,
  start: () => void,
) {
  const root = document.querySelector<HTMLElement>("#welcome")!;
  const play = root.querySelector<HTMLButtonElement>("#play")!;
  const help = root.querySelector<HTMLButtonElement>("#guide-button")!;
  const system = root.querySelector<HTMLButtonElement>("#system-settings")!;
  const guide = root.querySelector<HTMLDialogElement>("#guide")!;
  const menu = [play, help, system];
  const camera = new PerspectiveCamera(31, 1, 0.05, 210);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  // Leave space between the lettering, the lighthouse and the friends' ears.
  const hidden = scenery.filter(
    (o) => o.visible && (o.name === "building" || o.name === "parasol"),
  );
  for (const prop of hidden) prop.visible = false;
  const lighthouse = scenery.find(
    (o) => o.name === "lighthouse" && o.position.z < 0,
  );
  const originalSize = lighthouse?.scale.clone();
  const originalX = lighthouse?.position.x;

  // Pose the actual models for the group portrait. The save is only applied on entry.
  const portrait: Partial<Record<string, [number, number, number]>> = {
    bear: [0, 0.47, -0.055],
    cat: [-2.03, 0, 0.26],
    dog: [2.08, -0.02, -0.14],
  };
  const friends = actors.filter((a) => portrait[a.model.spec.id]);
  for (const a of actors) {
    const pose = portrait[a.model.spec.id];
    a.model.root.visible = Boolean(pose);
    if (!pose) continue;
    a.pos.set(pose[0], 0, pose[1]);
    a.model.root.rotation.y = pose[2];
  }

  help.onclick = () => {
    const layout = currentLayout;
    root.querySelector("#move-keys")!.textContent =
      layout.id === "wasd" ? " WASD 或方向鍵" : "方向鍵";
    root.querySelector("#action-keys")!.textContent = [
      keyLabel(layout.jump) + " 跳躍",
      keyLabel(layout.sit) + " 坐下",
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
  play.onclick = () => {
    window.removeEventListener("keydown", navigate, true);
    for (const prop of hidden) prop.visible = true;
    if (lighthouse && originalSize && originalX !== undefined) {
      lighthouse.scale.copy(originalSize);
      lighthouse.position.x = originalX;
    }
    for (const a of actors) {
      const [x, z] = a.model.spec.spawn;
      a.pos.set(x, 0, z);
      a.model.root.visible = true;
      a.model.root.rotation.y = 0;
      a.wave = a.pose.wave = 0;
    }
    root.remove();
    document.body.classList.remove("opening");
    start();
  };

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
      if (lighthouse && originalSize) {
        lighthouse.scale
          .copy(originalSize)
          .multiplyScalar(landscape ? 0.95 : 0.58);
        lighthouse.position.x = landscape ? -9.1 : -8.3;
      }
    },
    animate(t: number, dt: number) {
      const drift = reduced.matches ? 0 : Math.sin(t * 0.23) * 0.21;
      camera.position.set(drift, landscape ? 3.57 : 2.78, 11.75);
      camera.lookAt(0, 1.63, 0);
      if (!reduced.matches && t >= nextWave && friends.length) {
        friends[turn++ % friends.length].wave = 1.65;
        nextWave = t + 5.5;
      }
      friends.forEach((a, i) => a.tick(t + 0.45 + i * 0.56, dt));
    },
    ready() {
      if (!play.disabled) return;
      document.body.classList.remove("loading");
      play.querySelector("span")!.textContent = hasSave(actors)
        ? "繼續遊戲"
        : "開始遊戲";
      for (const button of menu) button.disabled = false;
    },
  };
}
