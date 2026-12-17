import { bearWatch } from "./watchModel";
import { timeMarkup } from "../../ui/watchDisplay";
import type { BagItem } from "../types";
const watchIcon = `<svg viewBox="0 0 40 40" aria-hidden="true">
  <g transform="rotate(12 20 20)">
    <rect x="13" y=".6" width="14" height="38.8" rx="4" fill="#337e76"/>
    <path d="M15 2v36m10 0V2" stroke="#ffdfaa" stroke-dasharray="1.8 1.2" fill="none"/>
    <g fill="#edb04c" stroke="#ae662c" stroke-width="1.1">
      <circle cx="10" cy="10" r="3.5"/><circle cx="30" cy="10" r="3.5"/>
      <circle cx="20" cy="20" r="13.5"/>
    </g>
    <circle cx="20" cy="20" r="11" fill="#fff8dd"/>
    <path d="M20 20l-5-3m5 3 5-6" fill="none" stroke="#553223" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="20" cy="20" r="1.7" fill="#e47444"/>
  </g>
</svg>`;

let model: ReturnType<typeof bearWatch> | undefined;
export const watch: BagItem = {
  id: "watch",
  category: "accessory",
  name: "小熊的手錶",
  subtitle: "Bear’s Watch",
  icon: { svg: watchIcon },
  readout(clock) {
    return (
      '<time class="watch-face" datetime="' +
      clock.display +
      '">' +
      timeMarkup(clock) +
      "</time>"
    );
  },
  preview(clock) {
    model ??= bearWatch();
    model.setTime(clock.minutes);
    return { root: model.root, shadow: 0.66 };
  },
  action({ clock }) {
    return {
      label: clock.pinned ? "收起畫面時鐘" : "在畫面顯示時間",
      use: () => {
        clock.pinned = !clock.pinned;
      },
    };
  },
};
