import { spells } from "../combat/magic/catalog";
import { rangedFor } from "../combat/ranged/catalog";
import { Box3, Group, Vector3 } from "three";
import type { BagItem } from "./types";
import { defaultOwner, outfitModel, type Suit } from "./garments";
import { prop, type Weapon } from "./props";

export type Wearable =
  | { slot: "body"; id: Suit }
  | { slot: "hand"; id: Weapon };
type Entry = [
  Wearable | { slot: "tool"; id: "portal" },
  string,
  string,
  string,
];
const catalog: Entry[] = [
  [
    { slot: "hand", id: "roseWhip" },
    "薔薇鞭",
    "Briar Rose",
    "戰利品。連按三次 □ 或 X 鍵，橫甩、回抽，再從上方重甩。",
  ],
  [
    { slot: "body", id: "galaBoutique" },
    "星夜絲絨禮服",
    "Midnight Gala",
    "蜜灣限定，深藍禮服配緞面翻領、酒紅領結與同色口袋巾。",
  ],
  [
    { slot: "body", id: "duffleBoutique" },
    "栗色格紋大衣",
    "Chestnut Duffle",
    "蜜灣限定，駝色格紋大衣配牛角扣與奶油色翻領，領口繫著莓紅圍巾。",
  ],
  [
    { slot: "body", id: "captainBoutique" },
    "白帆海軍外套",
    "Ivory Captain",
    "蜜灣限定，象牙白雙排扣外套，藏青色翻領與袖口鑲著金邊。",
  ],
  [
    { slot: "body", id: "moonBoutique" },
    "月光圓點裙",
    "Luna",
    "蜜灣限定，霧藍裙身搭配奶油色滾邊。",
  ],
  [
    { slot: "body", id: "brWearHoodBoutique" },
    "松林帽T",
    "Evergreen",
    "蜜灣限定，沉靜的松綠色與溫暖的麥芽色。",
  ],
  [
    { slot: "body", id: "pupRibBoutique" },
    "莓果羅紋衫",
    "Berry",
    "蜜灣限定，莓果粉的柔軟橫向羅紋。",
  ],
  [
    { slot: "hand", id: "sword" },
    "短劍",
    "Tideblade",
    "光沿著筆直的銀藍劍刃流動，金色護手上鑲著海色寶石。",
  ],
  [
    { slot: "hand", id: "longSword" },
    "長劍",
    "Long Tideblade",
    "劍刃是短劍的兩倍長，適合拉開距離，揮出大幅度的劈砍。",
  ],
  [
    { slot: "body", id: "armor" },
    "盔甲",
    "Dawn Guard",
    "圓肩甲配上金邊胸甲，胸前嵌著湖藍色的水晶。穿上後摔傷減半。",
  ],
  [
    { slot: "hand", id: "wand" },
    "魔法杖",
    "Winged Wand",
    "裝備後用 " +
      spells.map((s) => s.key).join("、") +
      " 選擇" +
      spells.map((s) => s.label).join("、") +
      "，按 X 消耗 MP 施法。",
  ],
  [
    { slot: "hand", id: "bow" },
    "弓箭",
    "Willow Bow",
    "拉滿弓弦，讓箭沿弧線飛向目標。",
  ],
  [
    { slot: "hand", id: "pistol" },
    "手槍",
    "Cherry Pop",
    "快速單發，適合近距離連續點射。",
  ],
  [
    { slot: "hand", id: "rifle" },
    "衝鋒槍",
    "Lagoon SMG",
    "輕按射擊一發，按住 □ 或 X 鍵持續射擊，放開即停。",
  ],
  [
    { slot: "hand", id: "rocket" },
    "火箭筒",
    "Acorn Rocket",
    "命中或飛到射程盡頭時爆炸，震退附近敵人。",
  ],
  [
    { slot: "hand", id: "sniper" },
    "狙擊槍",
    "Twilight Scope",
    "暮光瞄準鏡，適合林間快速追瞄。",
  ],
  [
    { slot: "hand", id: "aurora" },
    "極光狙擊槍",
    "Aurora Scope",
    "遠距高倍率鏡，威力強，回膛較慢。",
  ],
  [
    { slot: "tool", id: "portal" },
    "任意門",
    "Rainbow Door",
    "走進任意門，點選目的地泡泡就能進行時空轉移。按 P 鍵可直接開啟，測試期間所有景點均開放。",
  ],
  [
    { slot: "body", id: "bearDefault" },
    "天空藍帽 T（預設）",
    "Sky Blue Hoodie",
    "小熊的天空藍帽 T，左胸繡著 Br.。",
  ],
  [
    { slot: "body", id: "dogDefault" },
    "檸檬黃上衣（預設）",
    "Lemon Yellow Tee",
    "小狗的檸檬黃短袖，帶有水平細織紋。",
  ],
  [
    { slot: "body", id: "catDefault" },
    "櫻花粉帽 T（預設）",
    "Cherry Blossom Hoodie",
    "小貓原本的粉紅帽 T，領口繫著蝴蝶結，胸前有小兔子。",
  ],
  [
    { slot: "body", id: "bare" },
    "不穿衣服",
    "Natural Plush",
    "收起衣服，露出柔軟的絨毛。",
  ],
  [
    { slot: "body", id: "frostDot" },
    "雪絨圓點裙",
    "Snowdrop",
    "銀灰圓點、珍珠領和一圈奶白絨毛，配上霧藍毛絨短靴。",
  ],
  [
    { slot: "body", id: "snowCape" },
    "冬夜披肩裙",
    "Winter Waltz",
    "星屑黑裙罩上雪白披肩，兩顆絨球垂在胸前。",
  ],
  [
    { slot: "body", id: "checkHat" },
    "格紋貝雷裙",
    "Midnight Check",
    "斜戴毛球貝雷帽，珍珠項鍊搭配黑白格紋裙和黑靴。",
  ],
  [
    { slot: "body", id: "tweed" },
    "黑莓珍珠裙",
    "Blackberry Tweed",
    "黑白粗花呢織進細金線，珍珠領配櫻桃紅蝴蝶結。",
  ],
  [
    { slot: "body", id: "vanilla" },
    "香草圓點裙",
    "Vanilla Cream",
    "奶油底綴焦糖圓點，香檳色緞帶繫在腰間。",
  ],
  [
    { slot: "body", id: "rose" },
    "玫瑰披肩裙",
    "Rose Petal",
    "象牙白小披肩，搭配三層玫瑰粉花瓣裙襬。",
  ],
  [
    { slot: "body", id: "picnic" },
    "蘋果吊帶裙",
    "Apple Orchard",
    "紅白格紋襯衫配藍色吊帶裙，裙上縫了小蘋果。",
  ],
  [
    { slot: "body", id: "harbor" },
    "港灣條紋裙",
    "Harbor Day",
    "紅白條紋搭配淺藍短裙，海軍領繫上紅緞帶。",
  ],
  [
    { slot: "body", id: "pupCoral" },
    "夏威夷花短袖",
    "Aloha Hibiscus",
    "橘色短袖上開滿紅白扶桑花，綠葉一路延伸到袖口。",
  ],
  [
    { slot: "body", id: "pupLilac" },
    "椰林白短袖",
    "Palm Sunshine Tee",
    "白色短袖上印著綠色椰子樹和金橘色太陽。",
  ],
  [
    { slot: "body", id: "pupStripeBlue" },
    "海藍橫紋衫",
    "Puppy StripeBlue",
    "海藍橫紋衫，保留小狗喜歡的寬鬆下襬。",
  ],
  [
    { slot: "body", id: "pupStripeRed" },
    "櫻紅橫紋衫",
    "Puppy StripeRed",
    "櫻紅橫紋衫，保留小狗喜歡的寬鬆下襬。",
  ],
  [
    { slot: "body", id: "pupRibCream" },
    "天藍羅紋衫",
    "Sky Blue Rib Tee",
    "天藍羅紋衫，保留小狗喜歡的寬鬆下襬。",
  ],
  [
    { slot: "body", id: "pupRibMint" },
    "淺綠羅紋衫",
    "Light Green Rib Tee",
    "淺綠羅紋衫，保留小狗喜歡的寬鬆下襬。",
  ],
  [
    { slot: "body", id: "pupHoodPine" },
    "森林綠帽 T",
    "Puppy HoodPine",
    "森林綠帽 T，保留小狗喜歡的寬鬆下襬。",
  ],
  [
    { slot: "body", id: "pupHoodRose" },
    "蜜桃粉帽 T",
    "Puppy HoodRose",
    "蜜桃粉帽 T，保留小狗喜歡的寬鬆下襬。",
  ],
  [
    { slot: "body", id: "brWearClay" },
    "陶紅短袖",
    "Clay Tee",
    "細緻平織，圓領短袖。",
  ],
  [
    { slot: "body", id: "brWearMint" },
    "薄荷短袖",
    "Mint Tee",
    "細緻平織，圓領短袖。",
  ],
  [
    { slot: "body", id: "brWearStripeSea" },
    "海軍藍羅紋短袖",
    "Navy Rib Tee",
    "水平羅紋，圓領短袖。",
  ],
  [
    { slot: "body", id: "brWearStripeBerry" },
    "莓果羅紋短袖",
    "Berry Rib Tee",
    "水平羅紋，圓領短袖。",
  ],
  [
    { slot: "body", id: "brWearRibPine" },
    "松綠羅紋帽 T",
    "Pine Rib Hoodie",
    "水平羅紋，柔軟連帽搭配雙抽繩。",
  ],
  [
    { slot: "body", id: "brWearRibOat" },
    "燕麥羅紋帽 T",
    "Oat Rib Hoodie",
    "水平羅紋，柔軟連帽搭配雙抽繩。",
  ],
  [
    { slot: "body", id: "brWearHoodBlue" },
    "晴藍帽 T",
    "Blue Hoodie",
    "細緻平織，柔軟連帽搭配雙抽繩。",
  ],
  [
    { slot: "body", id: "brWearHoodHoney" },
    "蜂蜜帽 T",
    "Honey Hoodie",
    "細緻平織，柔軟連帽搭配雙抽繩。",
  ],
];

function display(model: Group) {
  const box = new Box3().setFromObject(model, true),
    size = box.getSize(new Vector3());
  const root = new Group();
  model.position.sub(box.getCenter(new Vector3()));
  root.add(model);
  root.scale.setScalar(Math.min(2.42 / size.x, 2.22 / size.y, 2 / size.z));
  root.position.y = 1.24;
  return { root, shadow: 0.55, bob: 0.027 };
}
export const gear = catalog.map(
  ([part, name, subtitle, description]): BagItem => {
    const model = () => {
      if (part.slot === "body") return outfitModel(part.id);
      const root = prop(part.id);
      root.rotation.y =
        part.id === "rocket" ? 0.83 : part.slot === "tool" ? -0.34 : -0.26;
      if (part.id === "roseWhip") {
        root.rotation.y = 0;
        return root;
      }
      if (part.slot === "hand")
        root.rotation.z =
          part.id === "sword" || part.id === "longSword" || part.id === "wand"
            ? -0.43
            : part.id === "bow"
              ? 0.23
              : -0.22;
      return root;
    };
    const weapon = part.slot === "hand" && rangedFor(part.id);
    return {
      id: part.id,
      name,
      subtitle,
      description: weapon
        ? description +
          ("scope" in weapon
            ? "右鍵或 G 開鏡，最高 " +
              weapon.scope.zoom +
              "×，射程 " +
              weapon.scope.range +
              " m。按 X 射擊，未開鏡 "
            : "按 X 射擊，射程 ") +
          weapon.range +
          " m，消耗 " +
          weapon.sp +
          " SP。"
        : description,
      category:
        part.slot === "tool"
          ? "tool"
          : part.slot === "body" && part.id !== "armor"
            ? "clothing"
            : "accessory",
      icon: { model },
      wear: part.slot === "tool" ? undefined : part,
      preview: () => display(model()),
      action({ wardrobe, openDoor }) {
        if (part.slot === "tool")
          return { label: "使用", inWorld: true, use: openDoor };
        const worn = wardrobe.wearing(part);
        if (defaultOwner(part.id))
          return {
            label: worn ? "已穿上" : "換回原裝",
            use: () => wardrobe.set({ ...wardrobe.current, body: undefined }),
          };
        return {
          label:
            part.slot === "hand"
              ? worn
                ? "收起"
                : "裝備"
              : worn
                ? "換回原裝"
                : part.id === "bare"
                  ? "脫下衣服"
                  : "穿上",
          use: () =>
            wardrobe.set({
              ...wardrobe.current,
              [part.slot]: worn ? undefined : part.id,
            }),
        };
      },
    };
  },
);
