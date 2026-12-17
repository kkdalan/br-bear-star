import { cast } from "../../characters/roster";

// Fan neighbours outwards, keeping the tip of each pencil line at the real
// position. Reserve space for captions and other faces before placing a new one.
export function faces(
  dots: number[][],
  labels: number[][],
  active: number,
  size: number,
  indices: number[],
  lateral = false,
) {
  const occupied: number[][] = [];
  const lines: string[] = [];
  const heads = dots.map(([x, y], i) => {
    let side = 0;
    for (const [a, b] of dots)
      if (Math.hypot(a - x, b - y) < 96 * size) side += Math.sign(x - a);
    // The narrow canyon runs north from the landing point. Keep it readable.
    const lean = lateral
      ? ((side > 0 ? 1 : -1) * Math.PI) / 2
      : Math.sign(side) * 0.86;
    let px = x,
      py = y,
      best = Infinity;
    for (const radius of lateral ? [100, 130, 158, 189] : [68, 99, 140, 179]) {
      for (let step = -8; step < 8; step++) {
        const angle = lean + (step * Math.PI) / 8;
        const u = x + Math.sin(angle) * radius * size;
        const v = y - Math.cos(angle) * radius * size;
        if (
          u < 46 * size ||
          u > 1536 - 46 * size ||
          v < 66 * size ||
          v > 1024 - 46 * size
        )
          continue;
        const overText = labels.some(
          ([a, b]) =>
            Math.abs(a - u) < 131 * size && Math.abs(b - v) < 73 * size,
        );
        const overFace = occupied.some(
          ([a, b]) => Math.hypot(a - u, b - v) < 91 * size,
        );
        const overDot = dots.some(
          ([a, b]) => Math.hypot(a - u, b - v) < 50 * size,
        );
        const penalty =
          radius +
          Math.abs(step) * 10 +
          (overText ? 250 : 0) +
          (overDot ? 200 : 0) +
          (overFace ? 500 : 0);
        if (penalty < best) {
          best = penalty;
          px = u;
          py = v;
        }
      }
    }
    occupied.push([px, py]);
    const index = indices[i];
    const selected = index === active;
    const ink = selected ? "#b45839" : "#746250";
    lines.push(`<path stroke="#fff9ec" stroke-width="${9 * size}" d="M${x} ${y}L${px} ${py}"/>
      <path stroke="${ink}" stroke-width="${4 * size}" d="M${x} ${y}L${px} ${py}"/>
      <circle cx="${x}" cy="${y}" r="${7 * size}" fill="${ink}" stroke="#fff9ec" stroke-width="${3 * size}"/>`);
    return `<g data-pin="${index}" aria-label="${cast[index].name}${selected ? "（操控中）" : ""}" transform="translate(${px} ${py}) scale(${size})">
      ${selected ? '<path d="M-19 -42l-7 -10M-3 -46l-1 -14M14 -42l6 -11" fill="none" stroke="#b45839" stroke-width="6" stroke-linecap="round"/>' : ""}
      <g transform="scale(2.1) translate(-20 -20)">${cast[index].portrait}</g>
    </g>`;
  });
  return lines.join("") + heads.join("");
}
