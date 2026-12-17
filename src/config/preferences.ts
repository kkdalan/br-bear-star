import { readStored, writeStored } from "../save/storage";
// Normal quality and wheel speed preserve the original desktop defaults.
export const options = {
  quality: { label: "畫面品質", choices: ["省電", "標準", "精細"] },
  speed: { label: "滾輪縮放", choices: ["慢速", "標準", "快速"] },
} as const;
export type Preference = keyof typeof options;
const values = { quality: 1, speed: 1 };
export const preferences = Object.keys(options) as Preference[];
try {
  const saved = JSON.parse(readStored("preferences") || "null");
  for (const key of preferences) {
    const value = saved?.[key];
    if (Number.isInteger(value) && options[key].choices[value] !== undefined)
      values[key] = value;
  }
} catch {
  // Use defaults if storage is disabled or an earlier value is invalid.
}

export function choosePreference(key: Preference, index: number) {
  values[key] = index;
  try {
    writeStored("preferences", JSON.stringify(values));
  } catch {
    // Settings still apply for this session.
  }
}
export function preference(key: Preference) {
  return values[key];
}
export const wheelSpeed = () => [0.55, 1, 1.6][values.speed];
export function renderScale(dpr: number) {
  return [Math.min(1, 0.8 * dpr), Math.min(1.7, dpr), Math.min(2, dpr * 1.35)][
    values.quality
  ];
}
