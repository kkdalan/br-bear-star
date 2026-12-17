import type { GameClock } from "../../environment/clock";
import type { Layer, Passage, Point, Region } from "./types";

export type Connection = readonly [from: string, to: string];
export function createWorld(
  definitions: readonly Region[],
  links: readonly Connection[],
  passages: readonly Passage[] = [],
) {
  const byId = new Map<string, Region>();
  for (const r of definitions) {
    if (!r.id.trim() || byId.has(r.id))
      throw new Error("區域 ID 重複或空白 " + r.id);
    if (
      !Number.isFinite(r.x) ||
      !Number.isFinite(r.z) ||
      !Number.isFinite(r.r) ||
      r.r <= 0 ||
      r.tracks.some(
        (path) =>
          path.length < 2 ||
          path.some(([x, z]) => !Number.isFinite(x) || !Number.isFinite(z)),
      )
    )
      throw new Error("區域範圍或步道無效 " + r.id);
    byId.set(r.id, r);
  }
  function get(id: string) {
    const region = byId.get(id);
    if (!region) throw new Error("找不到區域 " + id);
    return region;
  }
  const seen = new Set<string>();
  const decks = links.map(([a, b]) => {
    const from = get(a),
      to = get(b);
    const pair = JSON.stringify([a, b].sort());
    if (
      seen.has(pair) ||
      from.layer !== to.layer ||
      Math.hypot(from.x - to.x, from.z - to.z) <= from.r + to.r
    )
      throw new Error("橋梁重複、跨層或兩岸重疊 " + pair);
    seen.add(pair);
    return [from, to] as const;
  });
  for (const { from, to, entrance, exit } of passages) {
    const start = get(from),
      end = get(to);
    if (
      !(
        Number.isFinite(entrance.r) &&
        entrance.r > 0 &&
        Math.hypot(entrance.x, entrance.z) <= start.r &&
        Math.hypot(...exit) <= end.r
      )
    )
      throw new Error("跨區入口或出口超出範圍 " + from + " → " + to);
  }
  function layer(id: Layer) {
    const regions = definitions.filter((r) => r.layer === id);
    const connections = decks.filter(([from]) => from.layer === id);
    function regionAt(x: number, z: number, margin = 0) {
      return regions.find(
        (r) => (x - r.x) ** 2 + (z - r.z) ** 2 <= (r.r + margin) ** 2,
      );
    }
    return { id, regions, connections, regionAt };
  }
  // A light spot is an entrance only during the game's actual deep-night period.
  // A return journey is a separate passage so it can stay usable after sunrise.
  function passageAt(
    from: string,
    position: Point,
    clock: Pick<GameClock, "period" | "isDawn">,
  ) {
    return passages.find((p) => {
      if (p.from !== from) return false;
      if (p.via === "cloud-stairs" && !clock.isDawn) return false;
      const period = p.via === "starlight" ? "深夜" : p.period;
      const { x, z, r } = p.entrance;
      return (
        (!period || period === clock.period) &&
        Math.hypot(position[0] - x, position[1] - z) <= r
      );
    });
  }
  return { get, layer, passageAt };
}
export type WorldLayer = ReturnType<World["layer"]>;
export type World = ReturnType<typeof createWorld>;
