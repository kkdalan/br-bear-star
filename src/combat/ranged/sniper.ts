const base = {
  kind: "sniper",
  trajectory: "direct",
  linger: 0.43,
  push: 1.5,
  ammo: "sniperAmmo",
  label: "狙擊槍子彈",
  stock: 8,
  pack: 4,
  price: 100,
  range: 22,
  sp: 9,
  damage: 56,
  speed: 165,
  radius: 0.065,
  release: 0.57,
  cycle: 1.14,
  rounds: 1,
  kick: 0.27,
} as const;

export const sniper = {
  ...base,
  id: "sniper",
  scope: { range: 36, zoom: 4 },
} as const;
export const aurora = {
  ...base,
  id: "aurora",
  scope: { range: 60, zoom: 8 },
  speed: 210,
  damage: 68,
  sp: 12,
  kick: 0.36,
  cycle: 1.46,
  release: 0.65,
} as const;
