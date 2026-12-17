import type { Point } from "../regions/types";

// Travel ends at a trailhead. The other three layers are entered in the world.
export const destinations: {
  id: string;
  region: string;
  at: Point;
  name: string;
  subtitle: string;
  note: string;
}[] = [
  {
    id: "lagoon",
    region: "lagoon",
    at: [0, 4],
    name: "珍珠海域",
    subtitle: "PEARL LAGOON",
    note: "沿木棧道走進水灣，游向貝殼拱門。按 F 潛入海底皇宮，和魚群一起穿過珊瑚花園。",
  },
  {
    id: "cloud",
    region: "pines",
    at: [4, 13],
    name: "雲梯入口",
    subtitle: "CLOUD STAIRWAY",
    note: "松果高地的雲霧裡藏著一段白石階。踏上金色光圈，沿著雲梯走到天上神殿。",
  },
  {
    id: "meadow",
    region: "home",
    at: [9, -6],
    name: "星光草地",
    subtitle: "STARLIGHT MEADOW",
    note: "深夜零點至清晨六點前，星光會落在蜜灣島。走進光束就能升上星座，也可以在草地旁按 F 等到深夜。",
  },
  {
    id: "volcano",
    region: "volcano",
    at: [0, 21],
    name: "火焰山",
    subtitle: "EMBER MOUNTAIN",
    note: "循著黑岩海岸繞山散步。從南邊的觀景步道，可以看見亮橙色的熔岩一層層落下。",
  },
  {
    id: "glacier",
    region: "glacier",
    at: [0, 22],
    name: "冰雪王國",
    subtitle: "FROST KINGDOM",
    note: "順著雪松間的冰藍小徑上山。越過飄雪的林梢，找找冰晶塔尖下的金色窗燈。",
  },
  {
    id: "home",
    region: "home",
    at: [0, 4],
    name: "蜜灣島",
    subtitle: "HONEY BAY",
    note: "回到熟悉的草地。去看海、在小鎮逛逛，或沿著跨海橋開始下一趟旅程。",
  },
];
