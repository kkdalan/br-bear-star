import { chapter, currentStage, finished, stages } from "./chapter";
import { shops } from "./regions/honey-bay/plan";
import { facing, front } from "./buildings/dimensions";

function visit(style: "latte" | "leaf", title: string, text: string) {
  const shop = shops.find((s) => s.style === style)!;
  return {
    id: style,
    title,
    text,
    x: shop.x,
    z: shop.z + facing(shop) * (front + 1.5),
    goal: "走到" + shop.label + "正門前，找到店門口的標記。",
  };
}
const visits = [
  visit(
    "latte",
    "小貓的下午茶",
    "小貓聽說小鎮西邊有間時尚咖啡廳，想找一天約大家一起吃蛋糕。先去小貓家附近認認路吧。",
  ),
  visit(
    "leaf",
    "小狗的尋書路",
    "小狗想找一本介紹森林動物的圖鑑。牠記得南邊的小木屋附近有間森林書店，想請你幫忙找找。",
  ),
];
export type QuestSave = {
  tracked?: string;
  accepted: string[];
  completed: string[];
};
export const quests: QuestSave = { accepted: [], completed: [] };
export function restoreQuests(saved?: QuestSave) {
  const valid = (ids?: string[]) =>
    visits
      .filter((v) => Array.isArray(ids) && ids.includes(v.id))
      .map((v) => v.id);
  quests.completed = valid(saved?.completed);
  quests.accepted = valid(saved?.accepted).filter(
    (id) => !quests.completed.includes(id),
  );
  quests.tracked = quests.accepted.find((id) => id === saved?.tracked);
}
export function trackQuest(id?: string) {
  if (id && (!visits.some((v) => v.id === id) || quests.completed.includes(id)))
    return;
  if (id && !quests.accepted.includes(id)) quests.accepted.push(id);
  quests.tracked = id;
}
export function trackedStage() {
  return visits.find((v) => v.id === quests.tracked) ?? currentStage();
}
export function checkVisit(x: number, z: number) {
  const visit = visits.find(
    (v) =>
      quests.accepted.includes(v.id) && Math.hypot(x - v.x, z - v.z) <= 2.2,
  );
  if (!visit) return;
  quests.completed.push(visit.id);
  quests.accepted = quests.accepted.filter((id) => id !== visit.id);
  if (quests.tracked === visit.id) trackQuest();
  return visit.title;
}
export function questList() {
  const main = stages
    .slice(0, chapter.step + 1)
    .map((stage, i) => ({
      stage: i === chapter.step ? currentStage() : stage,
      id: undefined,
      done: i < chapter.step || finished(),
      active: i === chapter.step && !finished() && !quests.tracked,
      accepted: true,
    }))
    .reverse();
  const side = visits.map((stage) => ({
    stage,
    id: stage.id,
    done: quests.completed.includes(stage.id),
    active: quests.tracked === stage.id,
    accepted: quests.accepted.includes(stage.id),
  }));
  return [...main, ...side].sort((a, b) => Number(a.done) - Number(b.done));
}
