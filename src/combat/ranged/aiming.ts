import aimIcon from "./optic.svg?raw";
import * as T from "three";
import type { Actor } from "../../characters/controller";
import type { Orbit } from "../../camera/orbit";
import { scopeFor, type Scoped } from "./catalog";
import "./scope.css";

function reticle() {
  const lens = document.createElement("div");
  lens.id = "scope-view";
  lens.hidden = true;
  const ticks = Array.from({ length: 10 }, (_, i) => {
    const d = 18 * (i + 1),
      l = i % 5 === 4 ? 6 : 2.6;
    return "M" + d + " " + -l + "v" + 2 * l;
  }).join("");
  const axis = [0, 90, 180, 270]
    .map(
      (angle) =>
        '<g transform="rotate(' +
        angle +
        ')"><path d="M6 0H245' +
        ticks +
        '"/><path stroke-width="3" d="M187 0H245"/></g>',
    )
    .join("");
  lens.innerHTML =
    '<div><svg viewBox="-250 -250 500 500" fill="none" stroke="#141c21" aria-hidden="true">' +
    '<circle r="242" stroke="#eee1b0" opacity=".64"/><circle r="236" stroke="#e4c384" stroke-width="4" stroke-dasharray="1 11.357" opacity=".72"/>' +
    '<g stroke-width="1" class="reticle-lines">' +
    axis +
    '</g><circle r="2.3" fill="#ff573d" stroke="#641611" stroke-width=".8"/></svg><span></span></div>';
  return lens;
}

export function rifleScope(
  canvas: HTMLCanvasElement,
  orbit: Orbit,
  action: (key: string) => void,
) {
  const camera = new T.PerspectiveCamera(31, 1, 0.045, 440);
  const view = reticle();
  canvas.after(view);
  const readout = view.querySelector("span")!;
  const button = document.createElement("button");
  button.id = "scope-toggle";
  button.title = "瞄準 (G / 右鍵)";
  button.setAttribute("aria-label", "瞄準");
  button.hidden = true;
  button.innerHTML = aimIcon;
  button.setAttribute("aria-pressed", "false");
  document.querySelector("#vitals")!.append(button);
  let equipped: Scoped | undefined,
    pitch = 0,
    kick = 0;
  const pointers = new Map<number, { x: number; y: number }>();
  let moved = 0;
  function close() {
    if (view.hidden) return;
    pointers.clear();
    view.hidden = true;
    button.setAttribute("aria-pressed", "false");
  }
  function zoom(value: number) {
    if (!equipped) return;
    camera.zoom = T.MathUtils.clamp(value, 2, equipped.scope.zoom);
    camera.updateProjectionMatrix();
    readout.textContent =
      Number(camera.zoom.toFixed(1)) +
      "×  ·  MAX " +
      equipped.scope.range +
      " m";
  }
  function sync(actor: Actor) {
    if (
      orbit.camera.aspect !== camera.aspect ||
      orbit.camera.fov !== camera.fov
    ) {
      camera.aspect = orbit.camera.aspect;
      camera.fov = orbit.camera.fov;
      camera.updateProjectionMatrix();
    }
    const { model } = actor;
    camera.position.copy(actor.pos);
    camera.position.y += model.head.position.y * model.root.scale.y;
    camera.rotation.set(pitch + kick, orbit.yaw, 0, "YXZ");
    model.root.rotation.y = orbit.yaw + Math.PI;
  }
  button.onclick = () => action("KeyG");
  window.addEventListener("blur", close);
  canvas.addEventListener(
    "pointerdown",
    (e) => {
      if (e.button !== 2 || !equipped) return;
      e.stopImmediatePropagation();
      action("KeyG");
    },
    true,
  );
  canvas.addEventListener("contextmenu", (e) => {
    if (equipped) e.preventDefault();
  });
  view.oncontextmenu = (e) => e.preventDefault();
  view.onwheel = (e) => {
    e.preventDefault();
    zoom(camera.zoom * Math.exp(-e.deltaY * (e.deltaMode ? 16 : 1) * 0.002));
  };
  view.onpointerdown = (e) => {
    if (e.button === 2) return close();
    if (e.button !== 0) return;
    view.setPointerCapture(e.pointerId);
    moved = pointers.size ? Infinity : 0;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  };
  view.onpointermove = (e) => {
    const p = pointers.get(e.pointerId);
    if (!p) return;
    const dx = e.clientX - p.x,
      dy = e.clientY - p.y;
    const second = [...pointers.values()].find((q) => q !== p);
    if (second) {
      const span = Math.max(1, Math.hypot(second.x - p.x, second.y - p.y));
      zoom(
        (camera.zoom * Math.hypot(second.x - e.clientX, second.y - e.clientY)) /
          span,
      );
    } else {
      moved += Math.hypot(dx, dy);
      if (moved > 4) {
        const sensitivity =
          (2 * Math.tan((camera.fov * Math.PI) / 360)) /
          (camera.zoom * view.clientHeight);
        orbit.yaw -= dx * sensitivity;
        pitch = T.MathUtils.clamp(pitch - dy * sensitivity, -1.32, 1.32);
        camera.rotation.set(pitch + kick, orbit.yaw, 0, "YXZ");
      }
    }
    p.x = e.clientX;
    p.y = e.clientY;
  };
  view.onlostpointercapture = view.onpointercancel = (e) =>
    pointers.delete(e.pointerId);
  view.onpointerup = (e) => {
    if (pointers.delete(e.pointerId) && moved <= 4) action("KeyX");
  };
  return {
    camera,
    close,
    get active() {
      return !view.hidden;
    },
    toggle(actor: Actor) {
      if (!view.hidden) return close();
      if (
        !equipped ||
        equipped !== scopeFor(actor.model.wardrobe.current.hand) ||
        actor.combat.busy
      )
        return;
      pitch = -0.045;
      kick = 0;
      zoom(3);
      view.hidden = false;
      button.setAttribute("aria-pressed", "true");
      sync(actor);
    },
    update(actor: Actor, allowed: boolean, dt: number) {
      const next = allowed
        ? scopeFor(actor.model.wardrobe.current.hand)
        : undefined;
      if (equipped !== next) {
        close();
        equipped = next;
        button.hidden = !next;
      }
      if (!view.hidden) {
        kick *= Math.exp(-dt * 13);
        sync(actor);
      }
    },
    recoil() {
      if (!view.hidden && equipped) kick = equipped.kick * 0.09;
    },
    ray() {
      if (!view.hidden)
        return new T.Ray(
          camera.position.clone(),
          camera.getWorldDirection(new T.Vector3()),
        );
    },
  };
}
