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
    at: [14, 0],
    name: "珍珠海域",
    subtitle: "PEARL LAGOON",
    note: "在東岸碼頭按 F 搭船。往東的海面上有一片月牙形的礁群，潮水退去時，常有魚群穿梭其中。",
  },
  {
    id: "cloud",
    region: "pines",
    at: [4, 13],
    name: "雲梯入口",
    subtitle: "CLOUD STAIRWAY",
    note: "凌晨 04:30 至 05:59，松果高地的薄霧會化成雲梯。其他時段可在入口等到凌晨。跟著飛舞的小天使，登上天上神殿。",
  },
  {
    id: "meadow",
    region: "summit",
    at: [0, 2],
    name: "星見之丘",
    subtitle: "STARLIGHT MEADOW",
    note: "深夜走進草地上閃爍的星光就會升空，走回第一座星台中央的光圈就能回到地面。還沒到深夜時，可在草地旁按 F 等到午夜。",
  },
  {
    id: "volcano",
    region: "west",
    at: [3, 0],
    name: "暮潮港・往火焰山",
    subtitle: "EMBER MOUNTAIN",
    note: "在西岸碼頭按 F 搭船。越過乾燥的礫石灘，看看山腳蔓延的火焰與流下山壁的熔岩。這裡的火不會傷到布偶。",
  },
  {
    id: "glacier",
    region: "north",
    at: [0, 3],
    name: "北風港・往冰雪王國",
    subtitle: "FROST KINGDOM",
    note: "在北岸碼頭按 F 搭船。順著雪松間的冰藍小徑上山。越過飄雪的林梢，找找冰晶塔尖下的金色窗燈。",
  },
  {
    id: "home",
    region: "home",
    at: [0, 4],
    name: "蜜灣小鎮",
    subtitle: "HONEY BAY",
    note: "回到熟悉的草地。去看海、在小鎮逛逛，或循著河谷小路開始下一趟旅程。",
  },
];
