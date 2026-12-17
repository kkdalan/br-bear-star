import sketch from "./atlas/honey-bay.webp";
import { shadeIsland } from "./atlas/projection";
import type { Exploration } from "../world/exploration";

// Keep the paper grain and luminance of the original drawing underneath the
// coloured layer. A single small alpha mask records how far the friends walked.
export function chartArt() {
  return `<defs>
    <image id="notebook-ink" href="${sketch}" width="1536" height="1024"/>
    <filter id="graphite" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%">
      <feColorMatrix type="matrix" values="
        .19 .62 .07 0 .137
        .19 .62 .07 0 .114
        .19 .62 .07 0 .083
        0 0 0 1 0"/>
    </filter>
    <mask id="visited" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="1536" height="1024">
      <image id="visited-shape" width="1536" height="1024"/>
    </mask>
  </defs>
  <use href="#notebook-ink" filter="url(#graphite)"/>
  <use href="#notebook-ink" mask="url(#visited)"/>`;
}

// Fill the sea with the nearest coast's discovery state, so the little
// sailboat, waves and lighthouse regain their colours on a coastal walk.
// Only the original path is clickable. Cache the projection across visits.
function samples(width: number, height: number, scale: number) {
  const xs = new Float32Array(width * height).fill(NaN);
  const zs = new Float32Array(width * height);
  const queue = new Uint32Array(width * height);
  let n = 0;
  function put(i: number, x: number, z: number) {
    if (!Number.isNaN(xs[i])) return;
    xs[i] = x;
    zs[i] = z;
    queue[n++] = i;
  }
  shadeIsland(scale, (col, row, x, z) => put(row * width + col, x, z));
  for (let k = 0; k < n; k++) {
    const i = queue[k];
    if (i % width > 0) put(i - 1, xs[i], zs[i]);
    if (i % width < width - 1) put(i + 1, xs[i], zs[i]);
    if (i >= width) put(i - width, xs[i], zs[i]);
    if (i < xs.length - width) put(i + width, xs[i], zs[i]);
  }
  return { xs, zs };
}

export function colourTrail(svg: SVGSVGElement, exploration: Exploration) {
  const mask = svg.querySelector("#visited-shape")!;
  const scale = 4;
  const canvas = document.createElement("canvas");
  canvas.width = 1536 / scale;
  canvas.height = 1024 / scale;
  const ctx = canvas.getContext("2d")!;
  const image = ctx.createImageData(canvas.width, canvas.height);
  image.data.fill(255);
  let points: ReturnType<typeof samples> | undefined;
  let revision = -1;
  return () => {
    if (revision === exploration.revision) return;
    points ??= samples(canvas.width, canvas.height, scale);
    const { xs, zs } = points;
    for (let i = 0; i < xs.length; i++)
      image.data[i * 4 + 3] = exploration.ink(xs[i], zs[i]);
    ctx.putImageData(image, 0, 0);
    mask.setAttribute("href", canvas.toDataURL());
    revision = exploration.revision;
  };
}
