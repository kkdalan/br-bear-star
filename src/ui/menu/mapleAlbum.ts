import { readStored, writeStored } from "../../save/storage";
import { chapter, stages } from "../../world/chapter";
import { audio } from "../../audio/gameAudio";
import "./mapleAlbum.css";

const memories = [
  { step: 15, time: -1.03, title: "第一個進入夢鄉" },
  { step: 15, time: 1.82, title: "聽楓宿的三張床" },
  { step: 15, time: 4.83, title: "紙門後的毒針" },
  { step: 15, time: 10.42, title: "深夜驚醒" },
  { step: 15, time: 17.34, title: "逃出榻榻米房" },
  { step: 16, time: 0.73, title: "衝下石階" },
  { step: 16, time: 2.82, title: "庭院中的包圍網" },
  { step: 17, time: 1.76, title: "交錯的毒液" },
  { step: 18, time: 1.32, title: "從天而降的紅蘿蔔" },
  { step: 18, time: 6.56, title: "爆開的火光" },
  { step: 18, time: 9.27, title: "屋簷上的黑影" },
  { step: 18, time: 19.97, title: "楓樹上的兔子" },
];
const postcard = import.meta.glob<string>("./postcards/portal/maple.jpg", {
  eager: true,
  import: "default",
});
const cover = postcard["./postcards/portal/maple.jpg"];
let prints: Record<string, string> | undefined;
function album() {
  if (!prints) {
    try {
      const data = JSON.parse(readStored("mapleAlbum") ?? "null");
      if (data && typeof data === "object") prints = data;
    } catch {
      /* Storage may be disabled. */
    }
  }
  return (prints ??= {});
}
export function newAlbum() {
  prints = {};
  try {
    writeStored("mapleAlbum", "{}");
  } catch {
    /* Session only. */
  }
}

// Called immediately after the WebGL render, before the drawing buffer clears.
// Keep at most one small print per shot, even on retries. Never touch the save.
export function takePhoto(
  canvas: HTMLCanvasElement,
  step: number,
  time: number,
  dt: number,
) {
  const shot = memories.find(
    (m) => m.step === step && time >= m.time && time - dt < m.time,
  );
  if (!shot) return;
  const frame = document.createElement("canvas");
  frame.width = Math.max(
    1,
    Math.round(
      canvas.width * Math.min(1, 720 / Math.max(canvas.width, canvas.height)),
    ),
  );
  frame.height = Math.round((frame.width * canvas.height) / canvas.width);
  const ctx = frame.getContext("2d");
  if (!ctx || !frame.height) return;
  try {
    ctx.drawImage(canvas, 0, 0, frame.width, frame.height);
    const pictures = album();
    pictures[shot.title] = frame.toDataURL("image/jpeg", 0.82);
    writeStored("mapleAlbum", JSON.stringify(pictures));
  } catch {
    /* A full disk should not interrupt play or prevent chapter progress. */
  }
}
export function showAlbum(article: HTMLElement, stage: object) {
  const step = stages.findIndex((s) => s === stage);
  if (step < 14 || step > 19) return;
  const pictures = album();
  const cards = [{ step: 14, title: "紅楓神社", src: cover }];
  for (const shot of memories) {
    const src = pictures[shot.title];
    if (
      shot.step < chapter.step &&
      typeof src === "string" &&
      src.startsWith("data:image/jpeg;")
    )
      cards.push({ ...shot, src });
  }
  let index = cards.findIndex((c) => c.step === step);
  if (index < 0) index = cards.length - 1;
  const frame = document.createElement("figure");
  frame.className = "maple-album";
  frame.innerHTML =
    '<img><figcaption></figcaption><button aria-label="上一張">‹</button><button aria-label="下一張">›</button>';
  const img = frame.querySelector("img")!,
    label = frame.querySelector("figcaption")!;
  function turn(dir: number) {
    index = (index + dir + cards.length) % cards.length;
    const current = cards[index];
    img.alt = current.title;
    img.src = current.src;
    label.textContent =
      "任務相簿　·　" +
      current.title +
      (cards.length > 1 ? "　 " + (index + 1) + " / " + cards.length : "");
    if (dir) {
      audio.tap();
      article.scrollTop = 0;
    }
  }
  frame.querySelectorAll("button").forEach((b, i) => {
    b.hidden = cards.length < 2;
    b.onclick = () => turn(i ? 1 : -1);
  });
  const title = article.querySelector("h2")!;
  if (cards.length > 1) {
    const goal = article.querySelector<HTMLElement>(".chapter-goal")!;
    title.after(goal, frame);
  } else title.after(frame);
  turn(0);
  if (cards.length > 1) return turn;
}
