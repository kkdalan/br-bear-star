import { drawSurface, graphiteLayer } from "./landscape";
import type { surfaceData } from "./sketchbook";
import { survey } from "./plates";

// The offline atlas uses the same self-contained image URLs as the web game.
async function encode(canvas: OffscreenCanvas, quality: number) {
  const blob = await canvas.convertToBlob({ type: "image/webp", quality });
  const reader = new FileReader();
  return new Promise<string>((resolve, reject) => {
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

self.onmessage = async ({
  data,
}: MessageEvent<{
  bitmap: ImageBitmap;
  geometry: ReturnType<typeof surfaceData>;
}>) => {
  try {
    const canvas = new OffscreenCanvas(3072, 2048);
    const c = canvas.getContext("2d", { willReadFrequently: true })!;
    drawSurface(c, data.bitmap, undefined, survey, data.geometry);
    data.bitmap.close();
    const art = await encode(canvas, 0.93);
    graphiteLayer(c);
    const draft = await encode(canvas, 0.92);
    self.postMessage({ art, draft });
  } catch {
    self.postMessage(null);
  }
};
