import {
  CanvasTexture,
  Group,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  SRGBColorSpace,
} from "three";
import { Bricks, brass, walnut, sides } from "./kit";

// A little storybook print, drawn once when the cabin is built.
export function heroLegend(room: Group, b: Bricks, wall: number) {
  const canvas = document.createElement("canvas");
  canvas.width = 960;
  canvas.height = 540;
  const ctx = canvas.getContext("2d")!;
  const sky = ctx.createLinearGradient(0, 0, 0, 540);
  sky.addColorStop(0, "#33436e");
  sky.addColorStop(0.52, "#f59376");
  sky.addColorStop(0.78, "#ffcf7a");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 960, 540);
  const path = (color: string, d: string) => {
    ctx.fillStyle = color;
    ctx.fill(new Path2D(d));
  };
  const dot = (color: string, x: number, y: number, r: number) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  };
  const gold = "#ffdb7a",
    light = "#fff3bd",
    ink = "#22213e",
    wine = "#792f49";
  dot(light, 397, 254, 151);
  for (const [x, y, r] of [
    [49, 173, 11],
    [183, 108, 16],
    [280, 56, 10],
    [419, 43, 14],
    [524, 85, 7],
    [101, 51, 6],
    [905, 67, 12],
    [567, 29, 5],
  ]) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(r, r);
    path(
      light,
      "M0 -1.6 Q.12 -.2 1 0 Q.12 .2 0 1.6 Q-.12 .2 -1 0 Q-.12 -.2 0 -1.6",
    );
    ctx.restore();
  }
  path(
    "#bc6a70",
    "M0 258L99 164 226 330 294 271 446 391 572 285 781 405 960 240V540H0Z",
  );
  path(
    "#675279",
    "M0 327L80 282 192 366 301 318 454 423 626 333 760 390 960 222V540H0Z",
  );
  path(
    ink,
    "M0 431L123 397 236 402 356 388 418 419 358 428 492 540H0Z M534 540L630 431 588 414 732 367 960 322V540Z",
  );
  // Dragon wing, curled neck and horns.
  path(
    ink,
    "M679 301Q643 89 880 15Q827 90 954 204Q829 143 823 247Q747 182 730 312Z",
  );
  path(
    wine,
    "M708 226Q708 115 845 51L794 191Q742 164 708 226 M852 64Q844 104 913 176Q865 152 831 195Z",
  );
  path(
    ink,
    "M690 409Q808 286 645 210L635 161 690 145 694 103 733 160 765 143 770 196 813 189 807 231 849 228 833 266Q914 285 960 235V397L817 425Z",
  );
  path(wine, "M707 394Q806 305 699 219Q861 287 790 387Z");
  path(
    ink,
    "M738 203L660 226 604 272 520 256 509 224 576 209 615 150 665 146 766 75 725 154 782 132Z M630 159L619 100 684 160Z M667 225L579 307 539 291 603 254Z",
  );
  path(gold, "M597 194L663 171Q641 216 597 194");
  dot(ink, 628, 190, 6);
  path(light, "M524 255L546 259 534 273Z M558 261L577 265 561 279Z");
  path("#f05a33", "M556 280Q453 248 399 321L444 309 395 349Q475 316 556 280");
  path(gold, "M538 282L432 320 479 289Z");
  // The little bear faces the fire with a star on a round shield.
  path(
    ink,
    "M246 309L310 286 336 384 366 396 305 399 282 354 257 402 199 407 232 374Z",
  );
  path("#2485a0", "M246 287L301 288 320 347 236 349Z");
  path(
    "#bc283d",
    "M282 282C199 218 154 341 41 285Q110 381 229 334L193 369Q275 357 282 282",
  );
  path("#fb5038", "M263 282Q190 259 103 321Q151 341 263 282");
  dot(ink, 270, 246, 55);
  dot(ink, 231, 211, 23);
  dot(ink, 302, 202, 23);
  dot("#cf8140", 272, 247, 46);
  dot("#cf8140", 232, 211, 15);
  dot("#cf8140", 302, 202, 14);
  dot(gold, 309, 259, 21);
  dot(ink, 322, 249, 8);
  dot(ink, 295, 236, 6);
  path("#db3834", "M218 280L304 284 303 305 239 301Z");
  dot(ink, 341, 324, 59);
  dot(gold, 341, 324, 53);
  dot("#266080", 341, 324, 44);
  path(
    light,
    "M341 286L351 312 380 312 357 330 365 358 341 341 317 358 325 330 302 312 331 312Z",
  );
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  const art = new Mesh(
    new PlaneGeometry(3.2, 1.8),
    new MeshBasicMaterial({ map, toneMapped: false }),
  );
  art.name = "bear-and-dragon";
  const height = 2.54;
  art.position.set(0, height, wall + 0.27);
  room.add(art);
  const frame = b.at(0, height, wall + 0.22);
  frame.box(walnut, 0, 0, 0, 3.54, 2.14, 0.085);
  for (const k of sides) {
    frame.box(brass, 0, k * 0.927, 0.056, 3.31, 0.054, 0.037);
    frame.box(brass, k * 1.627, 0, 0.056, 0.054, 1.84, 0.037);
    frame.box(0x8b4c26, 0, k * 1.01, 0.06, 3.54, 0.113, 0.09);
    frame.box(0x8b4c26, k * 1.71, 0, 0.06, 0.113, 1.92, 0.09);
  }
}
