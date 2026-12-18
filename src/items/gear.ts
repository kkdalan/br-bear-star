import { Box3, Group, Vector3 } from "three";
import type { BagItem } from "./types";
import { outfitModel, type Suit } from "./garments";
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
    { slot: "hand", id: "sword" },
    "長劍",
    "Tideblade",
    "光沿著筆直的銀藍劍刃流動，金色護手上鑲著海色寶石。",
  ],
  [
    { slot: "body", id: "armor" },
    "盔甲",
    "Dawn Guard",
    "圓肩甲配上金邊胸甲，胸前嵌著湖藍色的水晶。",
  ],
  [
    { slot: "hand", id: "wand" },
    "魔法杖",
    "Winged Wand",
    "金環托著水晶，兩側長出一對小翅膀。",
  ],
  [
    { slot: "hand", id: "bow" },
    "弓箭",
    "Willow Bow",
    "彎曲的木弓配上青綠色箭羽，像林間的翠鳥。",
  ],
  [
    { slot: "hand", id: "pistol" },
    "手槍",
    "Cherry Pop",
    "紅棕色的短身造型，一隻小熊掌就握得住。",
  ],
  [
    { slot: "hand", id: "rifle" },
    "長槍",
    "Lagoon Rifle",
    "深湖綠的步槍，金屬外殼帶著細緻的磨砂紋路。",
  ],
  [
    { slot: "hand", id: "rocket" },
    "火箭筒",
    "Acorn Rocket",
    "橄欖綠的筒身，探出一顆紅色橡果般的火箭。",
  ],
  [
    { slot: "hand", id: "sniper" },
    "狙擊槍",
    "Twilight Scope",
    "暮紫色的長槍身，配上天藍色鏡片的瞄準鏡。",
  ],
  [
    { slot: "tool", id: "portal" },
    "任意門",
    "Rainbow Door",
    "走進彩虹世界，點選泡泡就能瞬間移動。散步時按 P 可直接選泡泡。",
  ],
  [
    { slot: "body", id: "sailor" },
    "水手服",
    "Sea Breeze",
    "海軍藍雙線滾邊，胸前繫著小紅領巾。",
  ],
  [
    { slot: "body", id: "ranger" },
    "森林斗篷",
    "Woodland Scout",
    "苔綠披肩別上兩片嫩葉，背後還有軟軟的風帽。",
  ],
  [
    { slot: "body", id: "berry" },
    "草莓洋裝",
    "Berry Picnic",
    "粉紅草莓、奶油花邊和圓點裙襬，適合草地野餐。",
  ],
  [
    { slot: "body", id: "varsity" },
    "棒球外套",
    "Home Team",
    "紅色排釦外套拼接米白袖子，胸口繡著隊徽。",
  ],
  [
    { slot: "body", id: "moon" },
    "星月法袍",
    "Moonlit Mage",
    "紫色寬袖法袍，金線沿著衣襬繞了一圈。",
  ],
  [
    { slot: "body", id: "bee" },
    "蜜蜂裝",
    "Honeybee",
    "蜂蜜色條紋配上小領結，轉身看看背後的翅膀。",
  ],
  [
    { slot: "body", id: "tux" },
    "紳士禮服",
    "Black Tie",
    "黑色翻領、紅色領結，還有一角白色口袋巾。",
  ],
  [
    { slot: "body", id: "festival" },
    "祭典浴衣",
    "Summer Festival",
    "藍地白花，繫一條珊瑚色腰帶去逛夏日祭典。",
  ],
  [
    { slot: "body", id: "denim" },
    "牛仔吊帶褲",
    "Farm Day",
    "橘色短袖搭配深藍丹寧，胸前縫了口袋和黃銅釦。",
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
      root.rotation.y = part.slot === "tool" ? -0.34 : -0.26;
      if (part.slot === "hand")
        root.rotation.z =
          part.id === "sword" || part.id === "wand"
            ? -0.43
            : part.id === "bow"
              ? 0.23
              : -0.22;
      return root;
    };
    return {
      id: part.id,
      name,
      subtitle,
      description,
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
        if (part.slot === "tool") return { label: "使用", use: openDoor };
        const worn = wardrobe.wearing(part);
        return {
          label:
            part.slot === "hand"
              ? worn
                ? "收起"
                : "裝備"
              : worn
                ? "換回原裝"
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
