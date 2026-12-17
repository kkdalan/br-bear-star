// Fill the centre first, then alternate sides. Larger groups fit the same
// camera framing. The title's scale never becomes the actor's in-world scale.
export function portraitLayout(count: number) {
  const scale = Math.min(1, 3 / count);
  return Array.from({ length: count }, (_, i) => {
    const slot = i + (count % 2 === 0 ? 1 : 0);
    const side = slot === 0 ? 0 : slot % 2 ? -1 : 1;
    const distance = Math.ceil(slot / 2) - (count % 2 === 0 ? 0.5 : 0);
    return {
      scale,
      x: side * (side < 0 ? 2.03 : 2.08) * distance * scale,
      z: side === 0 ? 0.47 : side < 0 ? 0 : -0.02,
      yaw: side === 0 ? -0.055 : side < 0 ? 0.26 : -0.14,
    };
  });
}
