// Step numbers are persisted. Step 8 is also the end of the first chapter in earlier saves.
export const king = { x: 70.55, z: -260.5 };
export const court = { x: 68, z: -257 };
export const shrine = { x: 171, z: -109.6 };
export const lodge = { x: 183, z: -96.3 };
export const yard = { x: 179, z: -99.1 };
export const trials = [
  {
    step: 9,
    kind: "tiger",
    name: "虎王",
    move: "猛虎撲擊",
    hp: 140,
    power: 15,
    wind: 0.85,
    reach: 1.8,
    at: court,
    pay: 120,
  },
  {
    step: 10,
    kind: "lion",
    name: "獅王",
    move: "獅吼震波",
    hp: 175,
    power: 22,
    wind: 1.25,
    reach: 3.35,
    at: court,
    pay: 150,
  },
  {
    step: 11,
    kind: "cobra",
    name: "蛇王",
    move: "碧鱗毒霧",
    hp: 195,
    power: 17,
    wind: 0.92,
    reach: 1.85,
    at: court,
    pay: 180,
  },
  {
    step: 16,
    kind: "lamp",
    name: "紙燈鬼",
    move: "鬼火落燈",
    hp: 92,
    power: 14,
    wind: 1.05,
    reach: 1.65,
    at: yard,
    pay: 85,
  },
  {
    step: 17,
    kind: "fox",
    name: "楓面狐",
    move: "殘葉突襲",
    hp: 145,
    power: 18,
    wind: 0.68,
    reach: 1.6,
    at: { x: 177, z: -97.7 },
    pay: 130,
  },
] as const;
export type Trial = (typeof trials)[number];
export const nextStages = [
  {
    title: "王城的邀請",
    ...king,
    goal: "走進西門，向噴泉西北方的國王請求試煉。靠近後按 F 鍵。",
    text: "鐘聲從城牆上傳來。小熊攤開畫滿折痕的地圖，指著城門說：「畫裡的勇者，也是從這裡出發的！」小貓和小狗一左一右，牽著牠走進王城。",
  },
  {
    title: "第一試・虎步",
    ...court,
    goal: "迎戰左護法虎王。等牠壓低身子，再從警示圈側面閃開。",
    text: "國王問：「你們之中，誰想成為勇者？」三隻小手一起舉了起來。國王微笑著傳召左右護法與御前守衛。",
  },
  {
    title: "第二試・獅吼",
    ...court,
    goal: "迎戰右護法獅王。退到震波範圍外，或按住 C 鍵面向牠防禦。",
    text: "虎王收起利爪，朝小熊點了點頭。獅王踏上石紋，整座庭院隨之震動。",
  },
  {
    title: "第三試・蛇影",
    ...court,
    goal: "迎戰御前守衛蛇王。留意腳下的毒霧，閃開後趁隙反擊。",
    text: "獅王讓出通道。蛇王盤在石紋中央，輕聲說：「眼睛看著我，腳下也別忘了。」",
  },
  {
    title: "星冠授勳",
    ...king,
    goal: "回到國王身邊，按 F 鍵接受勇者徽章。",
    text: "蛇王低下頭，三位守衛一同向國王行禮。「陛下，這三位旅人通過了所有試煉。」",
  },
  {
    title: "勇者的第一個假期",
    ...shrine,
    goal: "三位夥伴六項能力各提升 5 點。到紅楓神社穿過鳥居，按 F 鍵參拜。",
    text: "國王為三人別上星冠徽章。「我認可你們為星冠王城的勇者。」小熊摸了摸胸前的星星。小貓說：「勇者今天可以休假嗎？」小狗早就翻到了紅楓神社那一頁。",
  },
  {
    title: "楓下借宿",
    ...lodge,
    goal: "到神社東南方亮著紙燈籠的「聽楓宿」，在門前按 F 鍵借宿。",
    text: "三人低頭合掌。小熊這次許的願很短。「希望往後每一次出發，都能一起回家。」風一吹，簷下的鈴鐺響了兩聲。",
  },
  {
    title: "子夜的第三聲鈴",
    ...lodge,
    goal: "在聽楓宿過夜。",
    text: "夜深了。三床棉被排成一列，小狗的書還攤在枕頭旁。忽然，沒有風的院子裡，響起了第三聲鈴。",
  },
  {
    title: "提燈裡的眼睛",
    ...yard,
    goal: "擊退紙燈鬼。燈籠一亮就離開腳下的鬼火圈。",
    text: "紙窗映出一雙巨眼，簷下的燈籠竟自己飛過了石階。小熊握緊武器，擋在門前。",
  },
  {
    title: "面具下的狐影",
    ...trials[4].at,
    goal: "擊退楓面狐。腳下出現紅圈時，朝側邊閃避牠的突襲。",
    text: "一張白狐面具從落葉裡升起。火紅的狐尾一掃，滿地的楓葉都朝三人捲來。",
  },
  {
    title: "月下的援手",
    ...yard,
    goal: "狐影包圍了庭院，有人從鳥居的方向趕來。",
    text: "面具碎成幾道黑影，從四面撲向三人。就在這時，一個聲音從暗處喊道：「靠近我，別分開！」",
  },
  {
    title: "清晨的恩人",
    ...shrine,
    goal: "第二章完成　星冠王城認可的勇者",
    text: "一隻小兔子在最後一刻撐起月光，驅散了狐影。天亮時，三人已安然回到聽楓宿。小熊推開紙門，石階上留著一枚繫著白緞帶的御守。「我們得找到牠，親口說聲謝謝。」",
  },
];
