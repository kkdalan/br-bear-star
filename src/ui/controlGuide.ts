import { flightLearned } from "../characters/abilities";
import { spells } from "../combat/magic/catalog";
import { cast } from "../characters/roster";
import { currentLayout, keyLabel } from "../input/layout";

export function controlGuide() {
  const layout = currentLayout;
  const keyboardKey = (code: string) => keyLabel(code) + " 鍵";
  const keys = [
    [
      "散步",
      layout.id === "wasd" ? "方向鍵 / WASD 鍵" : "方向鍵",
      "依鏡頭方向移動。",
    ],
    [
      "奔跑",
      "Shift 鍵 + 移動",
      "立即開跑，不消耗 SP。長按移動鍵可逐漸加速，觸控搖桿推到底可直接跑。",
    ],
    ["跳躍", keyboardKey(layout.jump), "跳躍不消耗 SP。重摔會扣 HP。"],
    [
      "休息",
      keyboardKey(layout.sit),
      "依序坐下、躺下、站起。坐下每秒恢復 12 SP，躺下每秒恢復 20 SP，兩者每秒都恢復 1 MP。",
    ],
    [
      "劇情互動",
      "F 鍵",
      "靠近國王請求試煉或接受授勳，在紅楓神社參拜或借宿。也可以點畫面提示。",
    ],
    ["睡覺", "F 鍵", "床邊入睡，每秒恢復 5 HP、5 MP、25 SP。"],
    [
      "起床",
      "F 鍵 / " + keyboardKey(layout.sit),
      "提早醒來，或睡滿遊戲內 8 小時（實際 8 分鐘）自動起床。",
    ],
    ["揮手", keyboardKey(layout.wave), "讓布偶揮手打招呼。"],
    [
      "吃東西",
      keyboardKey(layout.eat),
      "打開點心盤補充體力。吃最愛的食物可額外恢復 15 SP。",
    ],
    [
      "切換角色",
      "1 – " + Math.min(9, cast.length) + " 鍵",
      "切換到對應編號的布偶，也可直接點選布偶。",
    ],
    [
      "近戰攻擊",
      "X 鍵",
      "空手、持劍或揮薔薇鞭時可連按三次使出三連擊，每次消耗 5 SP。",
    ],
    ["防禦", "C 鍵", "按住可擋住正面攻擊。撞擊前一刻按下可精準格擋。"],
    ["閃避", "Z 鍵", "單按向後撤，搭配方向鍵可指定閃避方向。"],
    ["遠程射擊", "X 鍵", "使用弓箭、槍械或火箭筒射擊，依武器消耗 SP。"],
    ["狙擊開鏡", "G 鍵 / 右鍵", "持狙擊槍時開鏡，再按一次收鏡。"],
    ["狙擊瞄準", "拖曳 / 滾輪", "開鏡後拖曳移動準星，用滾輪縮放。"],
    ["狙擊射擊", "左鍵 / X 鍵", "開鏡後朝準星指向的位置射擊。"],
    [
      "選擇魔法",
      spells.map((s) => s.key).join("、") + " 鍵",
      "裝備魔法杖後，依序選擇" + spells.map((s) => s.name).join("、") + "。",
    ],
    ["施放魔法", "X 鍵", "揮動魔法杖，消耗 MP 施放選好的魔法。"],
    ...(flightLearned()
      ? [
          [
            "飛行",
            "R 鍵",
            "起飛消耗 5 MP，飛行每秒消耗 1～3 MP，不消耗 SP。再按一次或魔力耗盡時降落。",
          ],
          [
            "飛行升降",
            keyboardKey(layout.jump) + " / " + keyboardKey(layout.sit),
            "飛行時按跳躍鍵上升，按休息鍵下降。",
          ],
        ]
      : []),
    ["查看地圖", "Esc 鍵", "查看布偶位置與探索範圍，再按一次關閉。"],
    ["旅行", "T 鍵", "開啟旅行選單，選擇目的地。"],
    ["雲梯", "步行", "凌晨可沿雲梯往返地面與雲端。"],
    [
      "星光升空",
      "步行",
      "深夜走進星光升空，走回第一座星台中央的光圈即可返程。",
    ],
    ["任意門", "P 鍵", "開啟時空轉移，測試期間可前往所有景點。"],
    ["搭船", "F 鍵", "在碼頭依提示登船。"],
    ["等待時段", "F 鍵", "依提示等到深夜或凌晨。"],
    [
      "游泳升降",
      "Space 鍵 / E 鍵",
      "長按空白鍵上浮，抵達水面會自動浮出。長按 E 鍵下潛。游泳與下潛都不消耗 SP。",
    ],
    ["自動下潛", "自動", "游進礁間水光，進入海底。"],
    ["浮出水面", "F 鍵", "從水下直接回到水面。"],
    ["自動行走", "點擊地面", "自動走到指定位置。"],
    ["摸摸布偶", "長按布偶", "按住布偶的臉，牠會瞇眼回應。"],
    ["旋轉鏡頭", "拖曳", "左右拖曳轉向，上拖看天空，下拖俯瞰。"],
    ["縮放鏡頭", "滾輪 / 雙指", "拉近或拉遠視角。"],
    ["鏡頭回正", "V 鍵", "讓鏡頭朝北並恢復預設距離。"],
    ["遊戲選單", "Tab 鍵", "開啟選單並暫停遊戲，再按一次返回。"],
    ["切換分頁", "Q 鍵 / E 鍵", "在遊戲選單中切換到上一頁或下一頁。"],
    ["使用藥水", "Tab 鍵 → 行李", "選擇回復藥補充 HP。每種藥水起始有 100 瓶。"],
    [
      "自動補給",
      "自動",
      "每探索 300 公尺，為庫存低於 3 份的食物或藥水補回最缺的 1 份。",
    ],
  ];
  return `<table class="key-guide" aria-label="操作說明">
      <thead><tr><th scope="col">操作</th><th scope="col">按鍵</th><th scope="col">效果描述</th></tr></thead>
      <tbody>${keys
        .map(
          ([action, key, effect]) => `<tr>
        <th scope="row">${action}</th>
        <td>${key === "自動" ? key : "<kbd>" + key + "</kbd>"}</td>
        <td>${effect.replace(/(\d) ([HMS]P)/g, "$1&nbsp;$2")}</td>
      </tr>`,
        )
        .join("")}</tbody>
    </table>`;
}
