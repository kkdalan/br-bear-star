import { readStored, writeStored } from "../save/storage";

export const channels = ["effects", "nature", "music"] as const;
export type Channel = (typeof channels)[number];
export const levels = { effects: 85, nature: 75, music: 40, muted: false };
try {
  const saved = JSON.parse(readStored("audio") || "null");
  for (const channel of channels) {
    const value = saved?.[channel];
    if (Number.isInteger(value) && value >= 0 && value <= 100)
      levels[channel] = value;
  }
  levels.muted = saved?.muted === true;
} catch {
  /* Audio can still run if storage is disabled. */
}

export function storeLevels() {
  try {
    writeStored("audio", JSON.stringify(levels));
  } catch {
    /* Settings still apply to this session. */
  }
}
