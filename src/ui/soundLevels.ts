import { channels, levels, storeLevels, type Channel } from "../audio/levels";
import { audio } from "../audio/gameAudio";
import { icon } from "./menu/icons";
import "./soundLevels.css";

const labels = { effects: "動作音效", nature: "環境音", music: "背景音樂" };

export function soundLevels(host: HTMLElement, inMenu: boolean) {
  const box = document.createElement("div");
  box.className = "sound-levels";
  box.innerHTML =
    '<div class="sound-bar"><span>' +
    (inMenu ? "音量" : icon("sound") + "聲音控制") +
    '</span><button type="button" class="mute-sound"></button></div>' +
    channels
      .map(
        (key) =>
          "<label><span>" +
          labels[key] +
          '</span><input type="range" min="0" max="100" step="5" aria-label="' +
          labels[key] +
          '" name="' +
          key +
          '"><output></output></label>',
      )
      .join("");
  host.append(box);
  const button = box.querySelector("button")!;
  const bars = [...box.querySelectorAll("label")];
  let index = 0;
  const select = (i: number) => {
    index = i;
    if (!inMenu) return;
    bars.forEach((bar, j) => bar.classList.toggle("adjusting", i === j));
    button.classList.toggle("adjusting", i === bars.length);
  };
  function refresh() {
    button.setAttribute("aria-pressed", String(levels.muted));
    button.innerHTML =
      icon(levels.muted ? "mute" : "sound") +
      (levels.muted ? "恢復聲音" : "全部靜音");
    bars.forEach((bar, i) => {
      const value = String(levels[channels[i]]);
      const input = bar.querySelector("input")!;
      input.value = value;
      input.setAttribute("aria-valuetext", value + "%");
      bar.querySelector("output")!.value = value + "%";
    });
  }
  function set(key: Channel, value: number) {
    levels[key] = Math.min(100, Math.max(0, value));
    refresh();
    audio.apply();
    storeLevels();
  }
  function toggle() {
    levels.muted = !levels.muted;
    storeLevels();
    refresh();
    audio.apply("effects");
  }
  button.onclick = toggle;
  bars.forEach((bar, i) => {
    const input = bar.querySelector("input")!;
    const key = channels[i];
    input.onfocus = () => select(i);
    input.onpointerdown = () => select(i);
    input.oninput = () => set(key, Number(input.value));
    input.onchange = () => audio.apply(key);
  });
  refresh();
  select(0);
  return {
    refresh,
    change(dir: number) {
      if (dir === 0) {
        select((index + 1) % (bars.length + 1));
        (bars[index] ?? button).scrollIntoView({ block: "nearest" });
      } else if (index === bars.length) toggle();
      else {
        const key = channels[index];
        set(key, levels[key] + dir * 5);
        audio.apply(key);
      }
    },
  };
}
