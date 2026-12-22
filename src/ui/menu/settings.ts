import { controlGuide } from "../controlGuide";
import { soundLevels } from "../soundLevels";
import { readStored, writeStored } from "../../save/storage";
import {
  choosePreference,
  options,
  preference,
} from "../../config/preferences";
import {
  chooseLayout,
  currentLayout,
  keyLabel,
  layouts,
} from "../../input/layout";
import { icon } from "./icons";

export const categories = [
  ["help", "操作說明", "guide"],
  ["keys", "鍵盤配置", "layout"],
  ["display", "畫面品質", "quality"],
  ["mouse", "滾輪縮放", "speed"],
  ["menu", "畫面按鈕", "hud"],
  ["sound", "聲音控制", "sound"],
  ["exit", "回到主畫面", "exit"],
] as const;
const modes = ["自動", "顯示", "隱藏"];
function readMode() {
  try {
    const index = Number(readStored("hud"));
    return modes[index] ? index : 0;
  } catch {
    return 0;
  }
}

export function menuSettings(
  resize: () => void,
  refreshKeys: () => void,
  save: () => boolean,
) {
  const exit = document.createElement("dialog");
  exit.id = "return-title";
  exit.setAttribute("aria-labelledby", "return-heading");
  exit.setAttribute("aria-describedby", "return-note");
  exit.innerHTML = `<section>
    <h2 id="return-heading">要回到主畫面嗎？</h2>
    <p id="return-note" role="status"></p>
    <div><button id="return-confirm" type="button" autofocus>確認</button>
    <button type="button">取消</button></div>
  </section>`;
  document.body.append(exit);
  const [yes, no] = exit.querySelectorAll("button");
  const note = exit.querySelector("p")!;
  function askExit() {
    note.textContent = "將儲存目前的遊戲進度，回到主畫面。";
    exit.showModal();
  }
  no.onclick = () => exit.close();
  yes.onclick = () => {
    if (!save()) {
      note.textContent = "無法儲存進度，請確認瀏覽器允許儲存資料後再試。";
      no.focus();
      return;
    }
    yes.disabled = true;
    location.reload();
  };
  exit.onkeydown = (e) => {
    e.stopPropagation();
    if (e.code === "ArrowLeft" || e.code === "ArrowRight") {
      e.preventDefault();
      (e.code === "ArrowLeft" ? yes : no).focus();
    }
    if (e.repeat && (e.code === "Enter" || e.code === "Space"))
      e.preventDefault();
  };
  let sound: ReturnType<typeof soundLevels> | undefined;
  let mode = readMode();
  const applyMode = () =>
    (document.body.dataset.hud = ["auto", "shown", "hidden"][mode]);
  applyMode();

  function group(
    key: Exclude<(typeof categories)[number][2], "guide" | "sound" | "exit">,
  ) {
    if (key === "layout")
      return {
        value: layouts.indexOf(currentLayout),
        description: "選擇習慣的按鍵組合。方向鍵在所有配置下都可以移動。",
        labels: layouts.map(
          (l) =>
            "<span>" +
            l.move +
            "</span>" +
            [l.jump, l.sit, l.wave, l.eat]
              .map((k) => "<kbd>" + keyLabel(k) + "</kbd>")
              .join(""),
        ),
        choose: (value: number) => {
          chooseLayout(layouts[value]);
          refreshKeys();
        },
      };
    if (key === "hud")
      return {
        value: mode,
        labels: modes,
        description:
          "自動模式下，電腦顯示狀態條和選單圖示，觸控螢幕保留操作按鈕。隱藏時仍可用鍵盤與滑鼠操作。",
        choose: (value: number) => {
          mode = value;
          applyMode();
          try {
            writeStored("hud", String(mode));
          } catch {
            /* Current session only. */
          }
        },
      };
    return {
      value: preference(key),
      labels: options[key].choices,
      description:
        key === "quality"
          ? "調整遊戲畫面的解析度。想讓散步更流暢，可以選擇省電。"
          : "調整滾輪拉近或拉遠鏡頭的速度，角色展示也會使用這項設定。",
      choose: (value: number) => {
        choosePreference(key, value);
        if (key === "quality") resize();
      },
    };
  }
  function render(host: HTMLElement, index: number) {
    const [glyph, label, key] = categories[index];
    host.scrollTop = 0;
    host.innerHTML = "<h2>" + icon(glyph) + label + "</h2>";
    sound = undefined;
    if (key === "exit") {
      host.insertAdjacentHTML(
        "beforeend",
        `<p>下次選擇「繼續遊戲」，就能從這裡接著冒險。</p>
        <button type="button" class="menu-cta">儲存並回到主畫面${icon("exit")}</button>`,
      );
      host.querySelector("button")!.onclick = askExit;
      return;
    }
    if (key === "sound") {
      sound = soundLevels(host, true);
      return;
    }
    if (key === "guide") {
      host.insertAdjacentHTML(
        "beforeend",
        `<div class="guide-scroll" tabindex="0">${controlGuide()}</div>`,
      );
      return;
    }
    const { value, labels, description, choose } = group(key);
    const keyboard = key === "layout";
    host.insertAdjacentHTML(
      "beforeend",
      "<p>" +
        description +
        "</p>" +
        (keyboard
          ? '<div class="configuration"><span>移動</span><span>跳躍</span><span>休息</span><span>揮手</span><span>進食</span></div>'
          : "") +
        '<div class="menu-choices">' +
        labels
          .map(
            (text, i) =>
              '<button type="button" class="' +
              (keyboard ? "configuration" : "") +
              '" aria-pressed="' +
              (i === value) +
              '">' +
              text +
              icon("check") +
              "</button>",
          )
          .join("") +
        "</div>",
    );
    host.querySelectorAll<HTMLButtonElement>("button").forEach(
      (btn, i) =>
        (btn.onclick = () => {
          choose(i);
          render(host, index);
        }),
    );
  }
  function change(host: HTMLElement, index: number, dir: number) {
    const key = categories[index][2];
    if (key === "guide" || key === "exit") return;
    if (key === "sound") return sound?.change(dir);
    const { value, labels, choose } = group(key);
    choose((value + dir + labels.length) % labels.length);
    render(host, index);
  }
  return {
    render,
    change,
    get confirming() {
      return exit.open;
    },
    confirm(host: HTMLElement, index: number) {
      if (categories[index][2] === "exit") return askExit();
      change(host, index, sound ? 0 : 1);
    },
  };
}
