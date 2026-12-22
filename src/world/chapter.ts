import { nextStages, trials } from "./royalRoad";
// Chapter progress belongs to the party, independent of the selected protagonist.
export const chapter = { step: 0, collapse: 0, crossed: false };
export const lessons = ["劍術", "遠程攻擊", "魔法"];
export const targetSite = { x: 5, z: -10.8 };
export const firingLineZ = -5.5;
// The board faces south. Leave room for the sword or stand back on the firing line.
export function practiceSpot() {
  const ranged = chapter.step === 2 || chapter.step === 3;
  return [targetSite.x, ranged ? firingLineZ : targetSite.z + 1.7];
}
export const guardian = { x: -8, z: -220 };
export const stages = [
  {
    title: "畫裡的勇者",
    x: 0,
    z: 0,
    radius: 5,
    goal: "到蜜灣小鎮中央的花朵草地，聽小熊說牠的夢想。",
    text: "小熊房裡有幅畫，勇者舉著劍，身後是一座小小的城。每晚睡前，小熊都想，畫裡的那個人，第一次離開家時會不會也害怕？",
  },
  {
    title: "第一課・劍術",
    ...targetSite,
    goal: "到北橋東側的蜜灣學校。在行李裝備短劍或長劍，靠近庭院的紅心靶，按 X 鍵揮劍。",
    text: "「我想當勇者。」小熊把地圖攤在草地上，爪子壓著捲起的紙角。「那你先把地圖拿正。」小狗笑了。小貓指著北橋旁的學校：「明天第一堂劍術課，我們三個一起去。」",
  },
  {
    title: "第二課・遠程攻擊",
    ...targetSite,
    goal: "往後退幾步，在行李裝備弓箭或槍械，面向紅心靶按 X 鍵射擊。",
    text: "劍尖在靶心旁留下一道白痕。小熊低頭一看，剛才踩出半步的地方，草皮都翻了起來。小狗退到白線後招手：「再試試看，這麼遠還打得到嗎？」",
  },
  {
    title: "第三課・魔法",
    ...targetSite,
    goal: "裝備魔法杖，按 4、5、6 或 7 鍵選擇魔法，再按 X 鍵擊中紅心靶。",
    text: "箭尾還在顫。小貓把魔杖握得太緊，杖頂的光也跟著抖。牠鬆開指尖，等那一點光穩穩落在紅圈裡。",
  },
  {
    title: "第一次出遠門",
    x: -16,
    z: -117,
    radius: 10,
    goal: "過小鎮北橋，沿岬角西北方的路走，在白樺湖畔南方穿過森林入口。",
    text: "放學鐘響了。三人走過北橋，回頭還能看見屋頂的銅鐘。小狗把地圖折到森林那頁：「趁天還亮，先找到湖邊的營地。」",
  },
  {
    title: "迷霧之森",
    x: -20,
    z: -152,
    radius: 7,
    goal: "避開毒香菇與荊棘毒蜂，沿林道向北，到白樺湖畔西岸的月光營地。",
    text: "過了拱門，小鎮的鐘聲就聽不見了。小狗在泥裡發現一串狼爪印。小貓拉住牠，指著枝頭那團黃黑色的東西：「先別動。牠的翅膀還在振。」",
  },
  {
    title: "神木的心",
    ...guardian,
    goal: "沿湖畔北路穿過狼群和枯木精。荊棘封住了山路，擊敗千年神木妖才能通往王城。留意樹幹上的薔薇鞭，向兩側閃開沿地面蔓延的尖根。",
    text: "營地裡，水壺剛冒出白煙。小狗把地圖攤在木箱上：「橋就在這棵樹後面。」紙上畫著一朵薔薇。霧裡，粗裂的樹皮緩緩張開，露出一雙幽綠的眼睛。",
  },
  {
    title: "開花的路",
    x: 62,
    z: -255,
    radius: 8,
    goal: "走過薔薇古橋，在北方岔路右轉，前往星冠王城的西門。",
    text: "樹皮一片片剝落，光從樹洞那頭照了進來。小熊撿起荊棘間的薔薇鞭，鞭柄上的花和地圖上的一模一樣。遠處傳來一聲鐘響。",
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
