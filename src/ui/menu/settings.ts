import { spells } from "../../combat/magic/catalog";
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
import { cast } from "../../characters/roster";
import { icon } from "./icons";

export const categories = [
  ["help", "操作說明", "guide"],
  ["keys", "鍵盤配置", "layout"],
  ["display", "畫面品質", "quality"],
  ["mouse", "滾輪縮放", "speed"],
  ["menu", "畫面按鈕", "hud"],
  ["sound", "聲音控制", "sound"],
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

function guide() {
  const layout = currentLayout;
  const keys = [
    ["散步", layout.id === "wasd" ? "方向鍵 / WASD" : "方向鍵"],
    ["奔跑", "長按方向鍵 / Shift + 移動"],
    ["跳躍", keyLabel(layout.jump)],
    ["休息 · 坐下、躺下、站起來", keyLabel(layout.sit)],
    ["揮手", keyLabel(layout.wave)],
    ["吃東西", keyLabel(layout.eat)],
    ["空手、短劍或長劍 · 連按三次", "X"],
    ["防禦 · 按住擋正面，撞擊前按可精準格擋", "C"],
    ["閃避 · 配方向鍵，單按後撤", "Z"],
    ["弓箭、槍械、火箭筒 · 射擊", "X"],
    ["狙擊槍 · 開鏡或收鏡", "G / 右鍵"],
    ["開鏡 · 瞄準與縮放", "拖曳 / 滾輪"],
    ["開鏡 · 射擊", "左鍵 / X"],
    [
      "魔法杖 · 選" + spells.map((s) => s.label).join("、"),
      spells.map((s) => s.key).join(" / "),
    ],
    ["魔法杖 · 施法（消耗 MP）", "X"],
    ["飛行魔法 · 起飛 / 降落", "R"],
    ["飛行上升 / 下降", keyLabel(layout.jump) + " / " + keyLabel(layout.sit)],
    ["切換角色", "1 – " + Math.min(9, cast.length)],
    ["查看地圖", "Esc"],
    ["旅行選單", "T"],
    ["任意門", "P"],
    ["碼頭搭船", "F"],
    ["游進礁間水光", "自動下潛"],
    ["直接浮出水面 / 等待時段", "F"],
    ["長按上浮 / 潛入水下", "Space / E"],
    ["鏡頭回正", "V"],
    ["遊戲選單", "Tab"],
  ];
  return (
    '<div class="key-guide">' +
    keys
      .map(
        ([action, key]) =>
          "<div><span>" + action + "</span><kbd>" + key + "</kbd></div>",
      )
      .join("") +
    '</div><p class="pointer-guide">' +
    icon("mouse") +
    "重摔會扣 HP，回復藥可補血。跑步、快游、下潛每秒分別消耗 4、5、2 SP。每段跳躍扣 6 SP，每次近戰攻擊扣 5 SP。吃點心或休息可恢復體力。坐下每秒恢復 12 SP，躺下每秒恢復 20 SP，兩者每秒都恢復 1 MP。靠近木屋裡的床，按 F 或點「睡覺」才能入睡。睡覺每秒恢復 5 HP、5 MP、25 SP，睡滿遊戲內 8 小時（實際 8 分鐘）自動起床，也可按休息鍵提早醒來。起飛消耗 5 MP，飛行每秒消耗 1～3 MP，魔力耗盡時自動降落。</p><p class=pointer-guide>每種藥水起始 100 瓶。每探索 300 公尺，會為庫存低於 3 份的食物或藥水補回最缺的 1 份。吃到最愛的食物額外恢復 15 SP。</p><p class=pointer-guide>在主畫面點地面散步，長按布偶摸摸牠。上拖看星空，下拖俯瞰，左右拖曳轉向。滾輪或雙指縮放。</p>"
  );
}

export function menuSettings(resize: () => void, refreshKeys: () => void) {
  let sound: ReturnType<typeof soundLevels> | undefined;
  let mode = readMode();
  const applyMode = () =>
    (document.body.dataset.hud = ["auto", "shown", "hidden"][mode]);
  applyMode();

  function group(
    key: Exclude<(typeof categories)[number][2], "guide" | "sound">,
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
    if (key === "sound") {
      sound = soundLevels(host, true);
      return;
    }
    if (key === "guide") {
      host.insertAdjacentHTML("beforeend", guide());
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
    if (key === "guide") return;
    if (key === "sound") return sound?.change(dir);
    const { value, labels, choose } = group(key);
    choose((value + dir + labels.length) % labels.length);
    render(host, index);
  }
  return {
    render,
    change,
    confirm(host: HTMLElement, index: number) {
      change(host, index, sound ? 0 : 1);
    },
  };
}
