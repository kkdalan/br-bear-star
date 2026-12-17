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
    note: "靠近貝殼按 F 下潛，游過海溝。深海有十二條螺旋夜市街，每條街都通往巨蚌裡的皇宮。",
  },
  {
    id: "cloud",
    region: "pines",
    at: [4, 13],
    name: "雲梯入口",
    subtitle: "CLOUD STAIRWAY",
    note: "從松果高地走入雲霧，沿著長長的雲梯登上神殿。向下拖曳看整片群島，抬頭看星星。",
  },
  {
    id: "meadow",
    region: "home",
    at: [9, -6],
    name: "星光草地",
    subtitle: "STARLIGHT MEADOW",
    note: "深夜零點至清晨六點前，走進光圈就會沿著星光升空。向上拖曳鏡頭看星座，或在草地旁按 F 等到深夜。",
  },
  {
    id: "volcano",
    region: "volcano",
    at: [0, 21],
    name: "火焰山",
    subtitle: "EMBER MOUNTAIN",
    note: "越過乾燥的礫石灘，看看山腳蔓延的火焰與流下山壁的熔岩。這裡的火不會傷到布偶。",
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
