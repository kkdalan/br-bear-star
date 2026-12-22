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
    reach: 2.07,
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
    reach: 3.85,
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
    reach: 2.13,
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
    reach: 1.9,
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
    reach: 1.84,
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
    text: "走到西門，小熊忽然停了下來。塔尖、拱窗、風裡的旗子，跟床頭那幅畫一模一樣。「我以前以為，走到這裡就算勇者了。」小貓輕輕推了牠一下：「那就進去問問。」",
  },
  {
    title: "第一試・虎步",
    ...court,
    goal: "迎戰左護法虎王。等牠壓低身子，再朝側面閃開。",
    text: "「想當勇者的，往前一步。」小熊剛跨出去，左右兩邊也各響了一聲腳步。虎王壓低肩膀：「先讓我看看你們的腳步。」",
  },
  {
    title: "第二試・獅吼",
    ...court,
    goal: "迎戰右護法獅王。退到震波範圍外，或按住 C 鍵面向牠防禦。",
    text: "利爪擦過石面。虎王收勢，獅王已經站上庭心。牠深吸一口氣，噴泉的水面泛起細紋。",
  },
  {
    title: "第三試・蛇影",
    ...court,
    goal: "迎戰御前守衛蛇王。留意蛇王蓄力吐霧的動作，閃開後趁隙反擊。",
    text: "獅吼的回音還沒散，蛇王已沿著石縫游到腳邊。「只盯著我的眼睛，可看不見毒霧。」",
  },
  {
    title: "星冠授勳",
    ...king,
    goal: "回到國王身邊，按 F 鍵接受勇者徽章。",
    text: "蛇王收起毒牙。小熊這才發現，自己正緊緊抓著夥伴的手。三位守衛讓出一條路，國王捧著三枚星冠徽章走了下來。",
  },
  {
    title: "勇者的第一個假期",
    ...shrine,
    goal: "六項能力各提升 5 點。可進王宮赴宴、跳舞或留宿，再到紅楓神社穿過鳥居，按 F 鍵參拜。",
    text: "「我認可你們為星冠王城的勇者。」小熊摸了摸胸前的星星，半天沒說話。小貓揉著痠痛的肩膀：「勇者能放一天假嗎？」小狗翻開旅店那頁：「紅楓神社，還有三張床。」",
  },
  {
    title: "楓下借宿",
    ...lodge,
    goal: "到神社東南方亮著紙燈籠的「聽楓宿」，在門前按 F 鍵借宿。",
    text: "小熊在鈴前合掌。「希望每次出發，我們都能一起回家。」鈴響了兩聲。小貓看見繩結上纏著一小截白緞帶，伸手去碰，緞帶已經隨風飄走了。",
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
    goal: "擊退紙燈鬼。燈籠一亮就移開，避開落下的鬼火。",
    text: "紙窗映出一雙巨眼，簷下的燈籠竟自己飛過了石階。小熊握緊武器，擋在門前。",
  },
  {
    title: "面具下的狐影",
    ...trials[4].at,
    goal: "擊退楓面狐。看見牠準備撲擊時，朝側邊閃避牠的突襲。",
    text: "紙燈熄滅，石階上卻多出一張白狐面具。小貓看見紙窗上多了三條火紅的尾巴。",
  },
  {
    title: "月下的援手",
    ...yard,
    goal: "狐影包圍了庭院，有人從鳥居的方向趕來。",
    text: "面具落地，裂成七道黑影。小狗把兩個夥伴拉到身邊。黑影越逼越近，鳥居下閃過一道白光。",
  },
  {
    title: "清晨的恩人",
    ...shrine,
    goal: "第二章完成　星冠王城認可的勇者",
    text: "天亮後，小熊推開紙門。石階上留著一枚月兔御守，繫著昨晚那截白緞帶。「我看見牠了，是一隻小兔子。」小貓說。小熊小心地收好御守：「這次，換我們去找牠。」",
  },
];
