export function sequence(seed: number) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}
