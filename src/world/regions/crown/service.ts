import * as T from "three";
import type { Actor } from "../../../characters/controller";
import type { Orbit } from "../../../camera/orbit";
import { audio } from "../../../audio/gameAudio";
import { group } from "../../../core/shapes";
import { animateCourse, silverware } from "../../../animation/feast";
import {
  courses,
  serving,
  isGlass,
  clearServings,
  stations,
  type Course,
} from "../../../food/feast";
import { stick } from "../../../input/pad";
import { floorY, tableX as mid } from "./upperFloor";

const maxPlates = 4;
const { clamp } = T.MathUtils;
function counter(a: Actor) {
  const z = a.pos.z + 255,
    dx = a.pos.x - mid;
  if (Math.abs(z) < 1.31 || Math.abs(z) > 7.04 || Math.abs(dx) > 5.08) return;
  const side = Math.sign(z);
  let nearest;
  let distance = 0.6;
  for (const p of stations) {
    const gap = Math.abs(p.dx - dx);
    if (p.side === side && gap <= distance) {
      distance = gap;
      nearest = p;
    }
  }
  return nearest;
}

export function buffet(
  scene: T.Scene,
  orbit: Orbit,
  notify: (s: string) => void,
) {
  const tray = group(scene);
  tray.name = "royal-tray";
  const marker = new T.Mesh(
    new T.OctahedronGeometry(0.105),
    new T.MeshStandardMaterial({ color: 0xffd376, emissive: 0xc3730a }),
  );
  marker.visible = false;
  scene.add(marker);
  const selections = new Map<Actor, Course[]>();
  function chosen(a: Actor) {
    let list = selections.get(a);
    if (!list) {
      list = [];
      selections.set(a, list);
    }
    return list;
  }
  const tools = silverware();
  let meal: ReturnType<typeof sit> | undefined,
    previous = "";
  function hint(a: Actor) {
    const p = counter(a),
      list = chosen(a);
    if (p)
      return (
        (list.includes(p.kind) ? "放回" : "拿取") +
        courses[p.kind] +
        "　" +
        list.length +
        " / " +
        maxPlates
      );
    const dz = Math.abs(a.pos.z + 255);
    if (dz >= 1.31 && dz < 7.04 && Math.abs(a.pos.x - mid) <= 1.42)
      return list.length
        ? "入席享用　" + list.length + " 道"
        : "先到長桌兩側取餐";
    return "";
  }
  function take(a: Actor) {
    const p = counter(a);
    if (!p) return false;
    const list = chosen(a),
      index = list.indexOf(p.kind);
    if (index !== -1) list.splice(index, 1);
    else if (list.length === maxPlates) {
      notify("餐盤裝不下了！先入席，或放回一道菜。");
      return true;
    } else list.push(p.kind);
    audio.select();
    notify(
      list.length
        ? "餐盤　" + list.map((k) => courses[k]).join("、")
        : "餐盤空了",
    );
    return true;
  }
  function update(a: Actor, inside: boolean, dt: number) {
    const p = inside && !meal && !a.upstairs ? counter(a) : undefined;
    marker.visible = !!p;
    if (p) {
      marker.position.set(mid + p.dx, floorY + 2.23, -255 + p.side * 3.93);
      marker.rotation.y += dt * 2.5;
    }
    const list = chosen(a);
    if (!inside) list.length = 0;
    tray.visible =
      !!list.length &&
      !a.upstairs &&
      !meal &&
      !a.sitting &&
      !a.combat.busy &&
      inside;
    if (tray.visible) {
      if (previous !== list.join()) {
        previous = list.join();
        clearServings(tray);
        let y = 0;
        for (const k of list) {
          const dish = serving(k);
          dish.position.y = y;
          dish.scale.setScalar(0.77);
          tray.add(dish);
          y +=
            0.77 *
            (isGlass(k)
              ? 0.61
              : k === "pot"
                ? 0.52
                : k === "cake"
                  ? 0.45
                  : k === "chicken"
                    ? 0.37
                    : 0.24);
        }
      }
      tray.rotation.y = a.model.root.rotation.y;
      tray.position
        .set(0.815, 0.79, 0.426)
        .applyQuaternion(tray.quaternion)
        .add(a.pos);
    }
    if (meal?.tick(dt)) {
      meal = undefined;
      return true;
    }
    return false;
  }
  function sit(a: Actor, side: number) {
    const root = group(scene, mid, floorY, -255 + side * 3.09);
    root.name = "royal-place";
    root.rotation.y = side === 1 ? 0 : Math.PI;
    const list = chosen(a);
    const plates = list.map((k, i) => {
      const dish = serving(k);
      const home = new T.Vector3(
        (i - (list.length - 1) / 2) * 0.79,
        1.15,
        1.35,
      );
      dish.position.copy(home);
      root.add(dish);
      return { k, dish, home, empty: false };
    });
    let index = 0,
      current: ReturnType<typeof animateCourse> | undefined,
      done = false,
      time = 0;
    const saved = { yaw: orbit.yaw, pitch: orbit.pitch, zoom: orbit.zoom };
    orbit.yaw = root.rotation.y;
    orbit.pitch = 0.51;
    orbit.zoom = 1;
    const bar = document.createElement("div");
    bar.className = "royal-service";
    const prev = document.createElement("button"),
      eat = document.createElement("button"),
      next = document.createElement("button"),
      leave = document.createElement("button");
    prev.textContent = "‹";
    next.textContent = "›";
    leave.textContent = "離席";
    prev.ariaLabel = "上一道";
    next.ariaLabel = "下一道";
    const label = document.createElement("small");
    label.textContent = "← → 或左搖桿選菜　Enter ／ ✕ 享用";
    bar.append(prev, eat, next, leave, label);
    document.body.append(bar);
    const cursor = group(root);
    const halo = new T.Mesh(
      new T.RingGeometry(0.398, 0.422, 64),
      new T.MeshBasicMaterial({ color: 0xffdb66, side: T.DoubleSide }),
    );
    halo.rotation.x = -Math.PI / 2;
    cursor.add(halo);
    function point() {
      const plate = plates[index];
      eat.textContent = courses[plate.k];
      cursor.add(tools.root);
      tools.root.position.set(0, 0.51, 0);
      for (const o of tools.root.children)
        o.visible = o === tools.fork || o === tools.blade;
      tools.fork.position.set(-0.036, 0, 0);
      tools.blade.position.set(0.036, 0, 0);
      tools.fork.rotation.set(0, 0, -0.72);
      tools.blade.rotation.set(0, 0, 0.72);
      cursor.visible = true;
      prev.disabled = next.disabled = plates.filter((p) => !p.empty).length < 2;
    }
    point();
    cursor.position.copy(plates[0].home);
    function change(step: number) {
      if (current || done || prev.disabled) return;
      do index = (index + step + plates.length) % plates.length;
      while (plates[index].empty);
      point();
      audio.select();
    }
    function select() {
      if (current || done) return;
      audio.select();
      const { dish, k } = plates[index];
      cursor.visible = false;
      tools.fork.rotation.set(0, 0, 0);
      tools.blade.rotation.set(0, 0, 0);
      current = animateCourse(k, dish, tools);
      dish.add(current.root);
      a.diningEnergy = 100;
      a.eating.start(
        isGlass(k)
          ? "drink"
          : k === "cake"
            ? "donut"
            : k === "curry"
              ? "onigiri"
              : "chicken",
        root.rotation.y,
        current,
      );
      bar.hidden = true;
    }
    function key(event: KeyboardEvent) {
      if (
        ![
          "ArrowLeft",
          "ArrowRight",
          "ArrowUp",
          "ArrowDown",
          "KeyA",
          "KeyD",
          "KeyF",
          "Enter",
          "Space",
          "Escape",
        ].includes(event.code)
      )
        return;
      event.stopImmediatePropagation();
      event.preventDefault();
      if (event.repeat || current) return;
      if (event.code === "Escape") done = true;
      else if (["ArrowLeft", "ArrowUp", "KeyA"].includes(event.code))
        change(-1);
      else if (["ArrowRight", "ArrowDown", "KeyD"].includes(event.code))
        change(1);
      else select();
    }
    window.addEventListener("keydown", key, true);
    prev.onclick = () => change(-1);
    next.onclick = () => change(1);
    eat.onclick = select;
    leave.onclick = () => {
      if (!current) done = true;
    };
    let held = false;
    function pad(p: Gamepad, pressed: (n: number) => boolean, dt: number) {
      const [x] = stick(p, 0),
        [rx, ry] = stick(p, 2);
      orbit.yaw -= rx * dt * 2.45;
      orbit.pitch += ry * dt * 1.45;
      if (pressed(14) || (!held && x < -0.52)) change(-1);
      if (pressed(15) || (!held && x > 0.52)) change(1);
      if (Math.abs(x) > 0.52) held = true;
      if (Math.abs(x) < 0.35) held = false;
      if (pressed(0)) select();
      if (pressed(1) && !current) done = true;
    }
    function tick(dt: number) {
      time += dt;
      const p = plates[index];
      if (current && !a.eating.kind) {
        current.dispose();
        current = undefined;
        p.empty = true;
        list.splice(list.indexOf(p.k), 1);
        if (!list.length) done = true;
        else {
          do index = (index + 1) % plates.length;
          while (plates[index].empty);
          point();
          bar.hidden = false;
        }
      }
      if (done) {
        window.removeEventListener("keydown", key, true);
        bar.remove();
        tools.root.removeFromParent();
        root.removeFromParent();
        clearServings(root);
        halo.geometry.dispose();
        halo.material.dispose();
        Object.assign(orbit, saved);
        a.diningEnergy = undefined;
        a.sitting = false;
        a.model.body.position.z = 0;
        return true;
      }
      const blend = 1 - Math.exp(-dt * 8);
      cursor.position.lerp(plates[index].home, blend);
      tools.root.position.y = current ? 0 : 0.49 + 0.035 * Math.sin(time * 3);
      for (const plate of plates) {
        const { dish, home } = plate;
        const active = !!current && plate === plates[index];
        dish.position.x = T.MathUtils.lerp(
          dish.position.x,
          active ? 0 : home.x,
          blend,
        );
        dish.position.z = T.MathUtils.lerp(
          dish.position.z,
          active ? 0.681 : home.z,
          blend,
        );
        dish.position.y =
          home.y +
          0.18 *
            Math.sin(Math.PI * clamp((home.z - dish.position.z) / 0.669, 0, 1));
      }
      return false;
    }
    function camera() {
      const cam = orbit.camera;
      orbit.pitch = clamp(orbit.pitch, 0.19, 1.08);
      const r = 3.84 / clamp(orbit.zoom, 0.8, 1.26);
      const target = new T.Vector3(
        mid,
        floorY + 1.66,
        root.position.z + 0.76 * side,
      );
      cam.position
        .set(
          Math.sin(orbit.yaw) * Math.cos(orbit.pitch),
          Math.sin(orbit.pitch),
          Math.cos(orbit.yaw) * Math.cos(orbit.pitch),
        )
        .multiplyScalar(r)
        .add(target);
      cam.zoom = 0.66 * Math.min(1, cam.aspect / 1.35);
      cam.updateProjectionMatrix();
      cam.lookAt(target);
    }
    return { camera, pad, tick };
  }
  return {
    hint,
    take,
    update,
    seat(a: Actor, side: number) {
      meal = sit(a, side);
    },
    hasFood(a: Actor) {
      return chosen(a).length > 0;
    },
    get meal() {
      return meal;
    },
  };
}
