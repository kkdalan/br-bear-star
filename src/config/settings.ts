export const actions = [
  "待機",
  "走路",
  "小跑",
  "跳躍",
  "休息",
  "揮手",
  "吃東西",
];
// The terrain grid uses metres. Keep rig and wardrobe preview coordinates local.
export const worldScale = 0.7;
export const view = {
  focusHeight: 1.49 * worldScale,
  height: 4.85,
  distance: 7.8,
  minZoom: 0.08,
  maxZoom: 4.2,
  wideStart: 0.72,
  overviewStart: 0.32,
  wideLift: 0.39,
};

// World units are metres, time is in seconds.
export const arrowPace = {
  walkUntil: 0.4,
  runAt: 1.2,
};

export const jumpSettings = {
  allowDoubleJump: false,
  gravity: 28.8,
  takeoffSpeed: 14.4,
  fallGravityScale: 2.56,
  horizontalBoost: 1.3,
  airSteering: 3.5,
  airDrag: 0.45,
};

export const timeSettings = {
  startMinutes: 16 * 60 + 30,
  dawnMinutes: 4 * 60 + 30,
  minutesPerSecond: 1,
  maxSleepMinutes: 8 * 60,
  coatGrowthDays: 3,
};
