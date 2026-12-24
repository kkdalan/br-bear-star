import * as T from "three";
import type { Actor } from "../../../characters/controller";
import { audio } from "../../../audio/gameAudio";
import { input } from "../../../input/controls";
import { stick } from "../../../input/pad";
import { beds, guestRoom, sill, sleepLean } from "./guestRoom";
import { dashOut, swarm, wakeEnd, waveSeconds, type Impact } from "./swarm";
import { yard } from "../../royalRoad";
import { heightAt } from "../../layout";
import "./night.css";

const { smoothstep: rise, lerp, clamp } = T.MathUtils;
const cameraTarget = new T.Vector3();
type Expose = (
  scene: T.Scene,
  camera: T.PerspectiveCamera,
  focus: number,
) => void;

export function nightRaid(world: T.Scene, actors: Actor[], hero: Actor) {
  const party = [hero, ...actors.filter((a) => a !== hero)];
  const camera = new T.PerspectiveCamera(47, 1, 0.05, 440);
  const arena = new T.Group();
  arena.name = "聽楓宿・毒蠍夜襲";
  const foes = swarm(arena);
  const slots = party.map((a, i) => {
    a.layer = "surface";
    a.waterReturn = undefined;
    a.onCloud = false;
    a.ground();
    a.vitals.restore();
    a.model.root.visible = true;
    for (const tuft of a.model.pile) tuft.visible = true;
    a.contacts.forEach((c) => (c.visible = false));
    a.pose.sit = 1;
    return {
      actor: a,
      bed: i,
      x: beds[i],
      side: i === 0 ? 0 : i === 1 ? -1 : 1,
      local: new T.Vector3(),
      outside: a.pos.clone(),
    };
  });
  const aim = slots[0].local,
    run = new T.Vector3(),
    dodgeDir = new T.Vector3(),
    axis = new T.Vector3();
  let room: ReturnType<typeof guestRoom> | undefined;
  let stage = 0,
    t = 0,
    combat = 0,
    guard = false,
    padGuard = false,
    flee = false,
    evade = 0,
    counter = 0,
    hurt = 0,
    flash = 0,
    sign = 1,
    attempt = 0;
  let feedback = "",
    notice = 0;
  const playable = () => stage !== 18 && combat >= 0;
  const hud = document.createElement("section");
  hud.className = "night-raid";
  hud.innerHTML =
    '<div class="story-caption"></div><div class="raid-goal"></div><output></output><nav><button data-key="KeyZ"><b>○</b> 短閃 <small>Z 鍵</small></button><button data-key="KeyC"><b>L1</b> 防禦 <small>C 鍵</small></button><button data-key="KeyX"><b>□</b> 反擊 <small>X 鍵</small></button></nav>';
  document.body.append(hud);
  const caption = hud.querySelector<HTMLElement>(".story-caption")!,
    hint = hud.querySelector<HTMLElement>(".raid-goal")!,
    feedbackBox = hud.querySelector("output")!,
    buttons = hud.querySelector("nav")!;
  const keys = Array.from(buttons.querySelectorAll("button"));
  const exit = document.createElement("button");
  exit.textContent = "↑　衝出紙門";
  exit.className = "raid-exit";
  hud.append(exit);
  exit.onclick = () => {
    flee = true;
  };
  keys.forEach((b) => {
    b.onpointerdown = (e) => {
      b.setPointerCapture(e.pointerId);
      action(b.dataset.key!);
    };
    b.onlostpointercapture = () => {
      if (b.dataset.key === "KeyC") guard = false;
    };
  });
  const message = (line: string, life = 0.55) => {
    feedback = line;
    notice = life;
  };
  function action(k: string) {
    if (k === "liftGuard" || k === "releaseGuard") guard = false;
    if (k === "KeyC") guard = true;
    if (!playable()) return;
    if (k === "KeyZ" && evade <= 0) {
      evade = 0.53;
      counter = 0;
      dodgeDir.copy(input(0, hero.abilities)).add(axis);
      if (stage === 15) dodgeDir.negate();
      if (dodgeDir.length() < 0.13) dodgeDir.set((sign *= -1), 0, 0);
      dodgeDir.normalize();
      audio.swing(0, 1);
    }
    if (k === "KeyX" && counter <= 0 && evade < 0.22) {
      counter = 0.59;
      audio.swing(1, 2);
    }
  }
  function pad(p: Gamepad, pressed: (i: number) => boolean) {
    const [x, z] = stick(p, 0);
    axis.set(x, 0, z);
    padGuard = !!p.buttons[4]?.pressed;
    if (pressed(1)) action("KeyZ");
    if (pressed(2)) action("KeyX");
  }
  function impact(at: T.Vector3): Impact {
    if (evade > 0.13 || Math.hypot(at.x - aim.x, at.z - aim.z) > 0.84) {
      message("閃過了");
      return "miss";
    }
    if (counter > 0.2) {
      audio.deflect(true);
      flash = 0.28;
      message("反擊成功");
      return "counter";
    }
    if ((guard || padGuard) && counter <= 0.2) {
      audio.deflect(false);
      hero.vitals.damage(1);
      flash = 0.19;
      message("擋下毒液");
      return "guard";
    }
    hero.vitals.damage(14);
    hurt = 0.39;
    message(
      hero.vitals.exposeToPoison(hero.ratings.immunity) ? "中毒了" : "受到攻擊",
    );
    audio.strike(0, 1);
    return "hit";
  }
  function enter(id: number, retry = false) {
    stage = id;
    t = stage === 15 ? (retry ? wakeEnd : -2.65) : 0;
    run.set(0, 0, 0.81);
    flee = false;
    hurt = evade = counter = flash = notice = 0;
    foes.reset();
    if (stage === 15) {
      room ??= guestRoom(party.map((a) => a.model.spec.id));
      room.scene.add(arena);
      arena.position.setScalar(0);
    } else {
      if (room) {
        room.dispose();
        room = undefined;
      }
      world.add(arena);
      arena.position.set(yard.x, heightAt(yard.x, yard.z), yard.z);
    }
    if (retry) {
      hero.vitals.restore();
      attempt++;
      message(stage === 15 ? "再試一次，往紙門跑！" : "重新抵擋這一波", 1.6);
    }
  }
  function move(dt: number) {
    const dir = input(0, hero.abilities).add(axis).clampLength(0, 1);
    if (stage === 15) {
      dir.negate(); // Looking south from behind the three beds.
      if (dir.lengthSq() > 0.01) flee = false;
      if (flee) dir.set(-run.x, 0, 1).normalize();
      run.addScaledVector(dir, dt * (guard || padGuard ? 1.49 : 3.4));
      if (dir.z > 0.25 && run.z > 3.54)
        run.x = T.MathUtils.damp(run.x, 0, 3.6, dt);
    }
    if (evade > 0.21) run.addScaledVector(dodgeDir, dt * 4.68);
    run.z = clamp(run.z, 0.68, sill + 0.35);
    run.x = clamp(run.x, -1.36, 1.36);
    if (stage !== 15 && evade < 0.18) {
      run.x = T.MathUtils.damp(run.x, 0, 6, dt);
      run.z = T.MathUtils.damp(run.z, 0.81, 6, dt);
    }
    if (Math.abs(run.x) > 0.93) run.z = Math.min(run.z, sill - 0.68);
    return stage === 15 ? dir.length() : 0;
  }
  function animateParty(dt: number, speed: number) {
    const indoor = stage === 15;
    const sprint = stage === 16 ? rise(t, 0, dashOut) : 1;
    const defend = guard || padGuard;
    for (const { actor: a, local, bed, x, side } of slots) {
      const f = a.model,
        player = a === hero;
      const lean = indoor ? sleepLean(t, bed) : 0;
      const step = indoor ? rise(t, 6.37 + 0.11 * bed, wakeEnd) : 1;
      const ready = step === 1 && sprint === 1;
      const shift = player
        ? Math.max(0, Math.sin(((0.53 - evade) * Math.PI) / 0.53))
        : Math.max(0, Math.sin(t * 3 + side) * 0.85);
      const block = player ? defend && counter <= 0.18 : true;
      const strike = player
        ? Math.max(0, Math.sin(counter * 5.32))
        : Math.max(0, Math.cos(t * 4 + side * 3) * 1.5 - 0.5);
      const duck = ready
        ? (player && hurt > 0 ? 0.81 : block ? 0.32 : 0) + shift * 0.32
        : 0;
      if (indoor) {
        const pass = rise(run.z, 2.99, 5.85);
        const behind = side < 0 ? 0.97 : 1.83;
        local.set(
          lerp(
            x,
            run.x * (1 - 0.58 * Math.abs(side)) + side * lerp(2.31, 0.71, pass),
            step,
          ),
          0.363 * (1 - rise(step, 0.64, 1)) + 0.2 * Math.sin(step * Math.PI),
          lerp(-1.4, run.z - (player ? 0 : pass * behind), step),
        );
      } else {
        const spacing = lerp(0.62, 1.97, rise(t, 0, 1.22));
        local.set(
          lerp(2, 0, sprint) + side * (stage === 16 ? spacing : 1.97),
          0,
          lerp(-5.64, 0, sprint) - 0.64 * Math.abs(side),
        );
        if (player && stage !== 18) {
          local.x += run.x * 0.51;
          local.z += (run.z - 0.81) * 0.42;
        }
        local.y =
          heightAt(local.x + yard.x, local.z + yard.z) - arena.position.y;
        a.pos.copy(local).add(arena.position);
      }
      const running = (step > 0 && step < 1) || (stage === 16 && t < dashOut);
      const pace = running ? 3.62 : ready ? speed * 3.58 : 0;
      a.pose.update(
        f,
        t,
        dt,
        pace,
        indoor && t < 6.36 + bed * 0.14,
        false,
        0,
        0,
        false,
        false,
        duck,
        lean > 0.5,
        lean,
      );
      a.shadow.visible = step > 0.99;
      a.shadow.rotation.x = -Math.PI / 2;
      a.shadow.position.set(0, 0.021, 0);
      f.root.rotation.set(0, ready ? side * 1.22 * (1 - speed) : 0, 0);
      if (ready) {
        f.head.rotation.y += 0.31 * Math.sin(t * 3.1 + side);
        if (stage !== 18 || t < 1.89) {
          f.body.rotation.z += player
            ? dodgeDir.x * shift * 0.57
            : shift * side * 0.3;
          if (player) f.body.rotation.x -= hurt * 0.73;
          if (block) {
            f.body.rotation.x += 0.17;
            f.head.rotation.x += 0.1;
          }
          for (const [j, arm] of f.arms.entries()) {
            const punch = j === 0 ? strike : 0;
            arm.rotation.x -=
              (block ? 1.91 : 0.52) * (1 - punch) + punch * 1.34;
            arm.rotation.z *= -0.6;
            arm.position.z += punch * 0.45;
          }
        }
      }
    }
  }
  function view(aspect: number) {
    camera.aspect = aspect;
    const pos = camera.position,
      focus = cameraTarget;
    const wide = Math.max(1, 1.43 / aspect);
    if (stage === 15) {
      if (t < 2.76) {
        const n = rise(t, -2.55, 2.76);
        pos.set(1.49 - n, 3.72 + 1.33 * n, 5.12 - 2.05 * n);
        focus.set(0, 0.94, -1.57);
        camera.fov = lerp(52, 47, n);
      } else if (t < 5.18) {
        const n = rise(t, 2.76, 5.18);
        pos.set(3.31, 1.25 + 0.28 * n, 2.46 - n);
        focus.set(6.4 - 0.84 * n, 0.92, -0.74);
        camera.fov = 51;
      } else if (t < wakeEnd) {
        const n = rise(t, 5.18, wakeEnd);
        pos.set(-1.38 + n, 4.32 + n * 2.46, 5.01);
        focus.set(0, 0.65, -1.23 + n);
        camera.fov = lerp(48, 63, n);
      } else {
        pos.set(run.x * 0.32, 6.34, run.z * 0.57 - 5.79);
        focus.set(run.x * 0.35, 0.77, run.z * 0.51 + 1.43);
        camera.fov = 62;
      }
    } else {
      const riseOut = stage === 16 ? rise(t, 0.24, 2.3) : 1;
      const close = stage === 18 ? rise(t, 0, 3.61) : 0;
      pos.set(
        1.45 * (1 - riseOut) + close * 2.2,
        lerp(2.05, 10.5, riseOut) - close * 7.87,
        lerp(3.34, 8.43, riseOut) - close * 1.24,
      );
      focus.set(
        0,
        0.69 + close * 0.44,
        stage === 16 ? lerp(-4.87, 0.45, rise(t, 0, 2.3)) : 0.45,
      );
      camera.fov = lerp(45, 56, riseOut) - close * 11;
      pos.add(arena.position);
      focus.add(arena.position);
    }
    camera.fov = Math.min(
      91,
      (2 * Math.atan(Math.tan((camera.fov * Math.PI) / 360) * wide) * 180) /
        Math.PI,
    );
    camera.lookAt(focus);
    camera.updateProjectionMatrix();
  }
  function ui() {
    const show = playable();
    const indoor = stage === 15;
    document.body.classList.toggle("raid-cinema", !show);
    buttons.hidden = hint.hidden = !show;
    exit.hidden = !show || !indoor;
    caption.hidden = show;
    if (!show) {
      caption.textContent = indoor
        ? t < 2.76
          ? t < -0.83
            ? "聽楓宿　·　「晚安，明天見。」"
            : "最後一盞燈暗了下來。"
          : t < 5.18
            ? "沙……沙……紙門後傳來一陣細響。"
            : "「快醒醒！床邊有毒蠍！」"
        : stage === 18
          ? t < 1.75
            ? "毒蠍又逼近了一步。"
            : "一道光從鳥居下掠過，擋住了蠍群。"
          : "「別分開！背靠背！」";
    } else {
      hint.textContent = indoor
        ? "毒蠍不停湧入　·　向前跑到庭院"
        : (stage === 16 ? "守住庭院" : "毒液交襲") +
          "　·　再撐 " +
          Math.max(0, Math.ceil(waveSeconds - combat)) +
          " 秒";
    }
    feedbackBox.hidden = !show || notice <= 0;
    feedbackBox.textContent = feedback;
    keys.forEach((b, i) =>
      b.classList.toggle(
        "pressed",
        [evade > 0, guard || padGuard, counter > 0][i],
      ),
    );
    hud.classList.toggle("hurt", hurt > 0);
    hud.classList.toggle("block", flash > 0);
  }
  document.body.classList.add("maple-raid");
  return {
    camera,
    get time() {
      return t;
    },
    get stage() {
      return stage;
    },
    get attempts() {
      return attempt;
    },
    get indoors() {
      return !!room;
    },
    get playing() {
      return playable();
    },
    action,
    pad,
    tick(dt: number, id: number, aspect: number) {
      if (stage !== id) enter(id);
      const previous = t;
      t += dt;
      if (stage === 15 && previous < 2.74 && t >= 2.74) audio.journey("wait");
      if (stage === 18 && previous < 1.75 && t >= 1.75) {
        audio.portal("open");
        hero.vitals.restore();
      }
      combat = t - (stage === 15 ? wakeEnd : stage === 16 ? dashOut : 0);
      notice -= dt;
      hurt = Math.max(0, hurt - dt);
      evade = Math.max(0, evade - dt);
      counter = Math.max(0, counter - dt);
      flash = Math.max(0, flash - dt);
      const speed = playable() ? move(dt) : 0;
      room?.update(t);
      animateParty(dt, speed);
      foes.tick(dt, stage, t, combat, aim, impact);
      view(aspect);
      ui();
      axis.setScalar(0);
      padGuard = false;
      if (playable()) {
        hero.vitals.tick(dt, true, "standing");
        if (hero.vitals.hp <= 0) {
          enter(stage, true);
          return false;
        }
      }
      return stage === 15
        ? run.z > sill
        : stage === 18
          ? t >= 5.6
          : combat >= waveSeconds;
    },
    drawRoom(expose: Expose) {
      if (!room) return;
      // Never persist local bed coordinates, even on a reload mid-scene.
      for (const s of slots) {
        s.outside.copy(s.actor.pos);
        room.scene.add(s.actor.model.root);
        s.actor.pos.copy(s.local);
      }
      try {
        expose(room.scene, camera, camera.position.distanceTo(cameraTarget));
      } finally {
        for (const s of slots) {
          world.add(s.actor.model.root);
          s.actor.pos.copy(s.outside);
        }
      }
    },
    dispose() {
      arena.removeFromParent();
      foes.dispose();
      room?.dispose();
      hud.remove();
      document.body.classList.remove("maple-raid", "raid-cinema");
      for (const { actor } of slots) {
        actor.contacts.forEach((c) => (c.visible = true));
        actor.pose.sit = 0;
      }
    },
  };
}
