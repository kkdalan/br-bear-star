import { nextStages, trials } from "./royalRoad";
// Chapter progress belongs to the party, independent of the selected protagonist.
export const chapter = { step: 0, collapse: 0, crossed: false };
export const lessons = ["劍術", "遠程攻擊", "魔法"];
export const targetSite = { x: 5, z: -10.8 };
export const guardian = { x: -8, z: -220 };
export const stages = [
  {
    title: "畫裡的勇者",
    x: 0,
    z: 0,
    radius: 5,
    goal: "到蜜灣小鎮中央的花朵草地，聽小熊說牠的夢想。",
    text: "小熊每天醒來，都會望著牆上那幅勇者迎戰惡龍的畫。今天，牠決定把藏了好久的夢想說出來。",
  },
  {
    title: "第一課・劍術",
    ...targetSite,
    goal: "到北橋東側的蜜灣學校。在行李裝備短劍或長劍，靠近庭院的紅心靶，按 X 鍵揮劍。",
    text: "「我想當勇者，想去王城看看真正的騎士！」小熊攤開手繪的地圖。小狗把圖轉正：「好好玩，我來帶路！」小貓笑了：「算我一份！」",
  },
  {
    title: "第二課・遠程攻擊",
    ...targetSite,
    goal: "往後退幾步，在行李裝備弓箭或槍械，面向紅心靶按 X 鍵射擊。",
    text: "「原來揮劍要先站穩。」小熊收好劍。小狗已經翻到下一頁，把射擊線畫在地上。",
  },
  {
    title: "第三課・魔法",
    ...targetSite,
    goal: "裝備魔法杖，按 4、5、6 或 7 鍵選擇魔法，再按 X 鍵擊中紅心靶。",
    text: "靶心傳來一聲脆響。小貓拿起魔法杖，挑了一顆跟蝴蝶結一樣漂亮的寶石。",
  },
  {
    title: "第一次出遠門",
    x: -16,
    z: -117,
    radius: 10,
    goal: "過小鎮北橋，沿岬角西北方的路走，在白樺湖畔南方穿過森林入口。",
    text: "三門課都通過了！小熊帶上咖哩飯，小貓分了三塊蛋糕，小狗收好地圖和炸雞。三個朋友約好，誰先看到王城，就要大聲喊出來。",
  },
  {
    title: "迷霧之森",
    x: -20,
    z: -152,
    radius: 7,
    goal: "避開毒香菇與荊棘毒蜂，沿林道向北，到白樺湖畔西岸的月光營地。",
    text: "霧裡傳來嗡嗡聲。小貓拉住小熊的背包，指著花叢：「那朵花有翅膀！」三人蹲下來，看見路邊一串巨大的爪印。",
  },
  {
    title: "神木的心",
    ...guardian,
    goal: "沿湖畔北路穿過狼群和枯木精。荊棘封住了山路，擊敗千年神木妖才能通往王城。紅圈亮起時離開攻擊範圍。",
    text: "在營火旁休息後，體力恢復了。小狗翻開圖鑑，認出了薔薇守護樹。小貓說：「它額頭的薔薇被荊棘纏住了。」小熊握住劍：「那就一起把刺斬斷吧！」",
  },
  {
    title: "開花的路",
    x: 62,
    z: -255,
    radius: 8,
    goal: "走過薔薇古橋，在北方岔路右轉，前往星冠王城的西門。",
    text: "樹妖張開嘴，整張臉沿著年輪碎開。洞口透進一線陽光，一根開著薔薇的藤鞭落在小熊腳邊。「帶上它吧。你們讓我想起，勇者為什麼要拔劍。」",
  },
  ...nextStages,
];
export const finished = () => chapter.step === stages.length - 1;
export const chapterName = () => (chapter.step < 8 ? "第一章" : "第二章");
export const recognized = () => chapter.step >= 13;
export const ratingBonus = () => (recognized() ? 5 : 0);
const throughHollow = {
  ...stages[7],
  x: guardian.x,
  z: guardian.z - 3.5,
  radius: undefined,
  goal: "已獲得薔薇鞭，可在行李中裝備。穿過神木臉上裂開的樹洞，踏上薔薇古橋。",
};
export const currentStage = () =>
  chapter.step === 7 && !chapter.crossed ? throughHollow : stages[chapter.step];
export function restoreChapter(step?: number, crossed?: boolean) {
  chapter.collapse = 0;
  chapter.step =
    typeof step === "number" &&
    Number.isInteger(step) &&
    step >= 0 &&
    step < stages.length
      ? step
      : 0;
  // Before the crossing was tracked, a victorious party could already be in the city.
  chapter.crossed =
    chapter.step >= 8 || (chapter.step === 7 && crossed !== false);
}
export const collapseSeconds = 2.2;
export const faceFallSeconds = 1.8;
export const faceFallTime = () =>
  chapter.step < 7 ? 0 : collapseSeconds - chapter.collapse;
export const passageBlocked = () => faceFallTime() < faceFallSeconds;
export function insideHollow(x: number, z: number) {
  return (
    !passageBlocked() &&
    Math.abs(x - guardian.x) < 2 &&
    Math.abs(z - guardian.z) <= 4.5
  );
}
export const gateClosed = () => chapter.step === 6;
export function direction(
  x: number,
  z: number,
  dest: { x: number; z: number } = currentStage(),
) {
  const dx = dest.x - x,
    dz = dest.z - z;
  const d = Math.round(Math.hypot(dx, dz));
  if (d < 3) return "就在附近";
  return (
    ["北", "東北", "東", "東南", "南", "西南", "西", "西北"][
      (Math.round((Math.atan2(dx, -dz) * 4) / Math.PI) + 8) % 8
    ] +
    "方　" +
    d +
    " m"
  );
}
export function chapterPage(x: number, z: number) {
  const stage = currentStage();
  const second = chapter.step >= 8;
  const checks = second ? trials.slice(0, 3).map((t) => t.name) : lessons;
  const title = second ? "第二章　星冠與月影" : "第一章　小熊的勇者夢";
  const offset = second ? 8 : 0;
  return `<article class="chapter-page"><b>${title}　·　${chapter.step - offset} / ${second ? nextStages.length - 1 : 8}</b>
   <h2>${stage.title}</h2><p>${stage.text}</p><div class="chapter-goal">${stage.goal}</div>
   <small>${finished() ? "紅楓神社" : direction(x, z)}</small>
   <div class="lesson-checks">${checks.map((name, i) => (chapter.step > offset + i + 1 ? "✓ " : "○ ") + name).join("　")}</div>
   ${recognized() ? "<small>✦ 星冠勇者　六項能力各 +5</small>" : ""}</article>`;
}
