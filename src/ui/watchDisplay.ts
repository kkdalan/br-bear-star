import type { GameClock } from "../environment/clock";

const skies = {
  凌晨: '<path d="M2 17h20M6 20h12M12 3v6m-3-3 3-3 3 3M3 9l2 2m14 0 2-2"/><path fill="#ffce78" d="M6.5 17a5.5 5.5 0 1 1 11 0Z"/>',
  白天: '<circle cx="12" cy="12" r="5" fill="#ffbf45"/><path d="M12 2v2m10 8h-2m-8 10v-2M2 12h2M5 5l1.5 1.5M19 5l-1.5 1.5M5 19l1.5-1.5M19 19l-1.5-1.5"/>',
  下午: '<path fill="#ffb14b" d="M5 15a7 7 0 0 1 14 0z"/><path d="M2 15h20M6 19h12M12 3v2M4 7l1.4 1.4M20 7l-1.4 1.4"/>',
  晚上: '<path fill="#ffcf7d" d="M20 16A9 9 0 0 1 9 3a9.2 9.2 0 1 0 11 13Z"/><path d="M17 3v6m-3-3h6"/>',
  深夜: '<path fill="#bbb5e3" d="m9 5 2 5 5 2-5 2-2 5-2-5-5-2 5-2Z"/><path d="M18 2v5m-2.5-2.5h5M19 15v6m-3-3h6"/>',
};
export function timeMarkup(clock: GameClock) {
  const label = clock.isDawn ? "凌晨" : clock.period;
  return (
    '<svg aria-hidden="true" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">' +
    skies[label] +
    "</svg><span>" +
    label +
    "</span><b>" +
    clock.display +
    "</b>"
  );
}

export function watchDisplay(clock: GameClock) {
  const watch = document.querySelector<HTMLTimeElement>("#watch-time")!;
  let displayed = -1;
  return () => {
    const minute = clock.pinned ? Math.floor(clock.minutes) : -1;
    if (displayed === minute) return;
    displayed = minute;
    watch.hidden = !clock.pinned;
    if (clock.pinned) {
      watch.dateTime = clock.display;
      watch.innerHTML = timeMarkup(clock);
    }
  };
}
