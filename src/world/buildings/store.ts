import { front } from "./dimensions";
import { shopDoor, mat } from "./door";
import { shopPlan, doorX } from "./plan";
import * as T from "three";
import { shape } from "../../core/shapes";
import {
  Bricks,
  lantern,
  brass,
  iron,
  milk,
  pi,
  porcelain,
  sides,
  sill,
  walnut,
} from "./kit";
import { badge, display } from "./goods";
import type { House, Style } from "./styles";

function shopName(group: T.Group, s: Style, name: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 128;
  const p = canvas.getContext("2d")!;
  const ink = "#" + s.sash.toString(16).padStart(6, "0");
  p.fillStyle = "#fff2d5";
  p.fillRect(0, 0, 768, 128);
  p.strokeStyle = "#ce9652";
  p.lineWidth = 4;
  p.strokeRect(8, 8, 752, 112);
  p.textAlign = "center";
  p.textBaseline = "middle";
  p.font = "bold 86px Georgia,serif";
  p.fillStyle = ink;
  p.fillText(name, 384, 68, 578);
  for (const x of [66, 702]) {
    p.save();
    p.translate(x, 64);
    p.rotate(Math.PI / 4);
    p.fillStyle = "#d89842";
    p.fillRect(-10, -10, 20, 20);
    p.restore();
  }
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 8;
  const plate = shape(
    group,
    new T.PlaneGeometry(3.39, 0.531),
    new T.MeshBasicMaterial({ map }),
    0,
    3.1,
    2.976,
  );
  plate.name = "shop-name";
  plate.castShadow = false;
}

function wallLamp(b: Bricks) {
  b.disc(iron, 0, 0, 0, 0.135, 0.124);
  b.box(iron, 0, 0, 0.177, 0.054, 0.059, 0.389);
  b.post(iron, 0, -0.033, 0.368, 0.073, 0.184);
  b.spire(iron, 0, -0.147, 0.368, 0.182, 0.14);
  b.part(lantern, 0xffd273, 0, -0.342, 0.368, 0.123, 0.271, 0.123);
  b.post(brass, 0, -0.469, 0.368, 0.153, 0.052);
  b.dome(iron, 0, -0.518, 0.368, 0.061);
  for (const x of sides)
    for (const z of sides)
      b.post(iron, x * 0.094, -0.338, 0.368 + z * 0.087, 0.014, 0.264);
}

function bladeSign(b: Bricks, s: Style) {
  b.box(iron, 0, 0.323, 0.554, 0.066, 0.075, 1.38);
  b.box(iron, 0, 0.242, 0, 0.133, 0.46, 0.154);
  b.at(0, 0.204, 0.249, 0, 0, -pi / 6).box(iron, 0, 0, 0, 0.051, 0.057, 0.621);
  b.dome(brass, 0, 0.323, 1.249, 0.071);
  for (const z of [0.556, 1.009]) b.post(brass, 0, 0.189, z, 0.022, 0.267);
  for (const sign of sides) {
    const f = b.at(0, -0.241, 0.787, (sign * pi) / 2);
    f.disc(brass, 0, 0, 0.027, 0.405, 0.079);
    f.disc(s.sash, 0, 0, 0.079, 0.359, 0.048);
    badge(f.at(0, 0, 0.107), s.motif);
  }
}

function awning(b: Bricks, s: Style) {
  const count = s.roofline === "tower" ? 9 : 11;
  const step = 3.75 / count;
  for (let i = 0; i < count; i++) {
    const f = b.at((i - (count - 1) / 2) * step, 2.824, 1.891);
    const c = i % 2 ? porcelain : s.stripe;
    // Hinged slats, a round nose and one semicircular valance per stripe.
    f.at(0, -0.092, 0.263, 0, 0, 0.323).box(
      c,
      0,
      0,
      0,
      step - 0.007,
      0.102,
      0.637,
    );
    f.at(0, -0.252, 0.627, 0, 0, 0.73).box(
      c,
      0,
      0,
      0,
      step - 0.007,
      0.102,
      0.301,
    );
    f.box(c, 0, -0.443, 0.726, step - 0.007, 0.231, 0.123);
    f.at(0, -0.535, 0.726, 0, pi).fan(c, 0, 0, 0, step * 0.487, 0.124);
    f.stud(c, 0, -0.032, 0.182, 0.059, 0.048);
  }
  for (const side of sides) {
    b.at(side * 1.75, 2.309, 2.154, 0, 0, -0.58).box(
      iron,
      0,
      0,
      0,
      0.047,
      0.052,
      0.786,
    );
    b.disc(brass, side * 1.76, 2.582, 2.495, 0.059, 0.1);
  }
}

export function shopfront(b: Bricks, group: T.Group, s: Style, shop: House) {
  // Deep shelf, transoms and kick panels. The front surface of the doorway sits at z=1.95.
  b.box(s.sash, -1.103, 1.496, 1.49, 1.968, 2.995, 0.129);
  const bay = b.at(-0.456, 0, 0).stretch(0.765, 1, 1);
  bay.glass(0x5392a0, -0.71, 1.547, 1.578, 2.419, 1.91);
  bay.box(s.trim, -0.718, 0.394, 1.751, 2.579, 0.514, 0.374);
  const window = bay.at(-0.706, 0, 1.767);
  if (shop.style === "crispy") {
    for (const i of [-1, 0, 1]) {
      const bucket = window.at(i * 0.69, 0.71, 0);
      bucket.post(milk, 0, 0.29, 0, 0.316, 0.56);
      for (const y of [0.09, 0.46]) bucket.post(s.trim, 0, y, 0, 0.322, 0.087);
      for (const k of sides) {
        const leg = bucket.at(k * 0.118, 0.62, 0, 0, -k * 0.4);
        leg.post(milk, 0, 0.28, 0, 0.043, 0.46);
        leg.dome(0xe58c21, 0, 0.098, 0, 0.157, 0.243, 0.147);
        for (const j of sides) leg.dome(milk, j * 0.04, 0.51, 0, 0.056);
      }
    }
  } else display(window, s.motif, group, 0, shop.style);
  for (let i = -1; i <= 1; i++) {
    const x = -0.708 + i * 0.797;
    bay.box(s.sash, x, 0.394, 1.947, 0.7, 0.354, 0.064);
    bay.box(s.trim, x, 0.394, 1.994, 0.612, 0.27, 0.045);
    bay.disc(brass, x, 0.394, 2.025, 0.04, 0.03);
  }
  for (let i = 0; i <= 3; i++)
    bay.box(
      i === 0 || i === 3 ? s.sash : milk,
      -1.897 + i * 0.794,
      1.584,
      1.97,
      0.075,
      1.917,
      0.093,
    );
  bay.box(milk, -0.714, 1.862, 1.97, 2.396, 0.062, 0.115);
  bay.box(sill, -0.714, 0.609, 1.987, 2.61, 0.116, 0.294);
  bay.box(porcelain, -0.714, 0.681, 1.993, 2.68, 0.07, 0.343);
  for (const x of [-2.058, -0.207, 2.044]) {
    b.box(s.trim, x, 1.412, 1.836, 0.237, 2.636, 0.309);
    b.box(s.sash, x, 1.458, 1.987, 0.123, 2.166, 0.074);
    for (const y of [0.26, 2.558]) {
      b.box(milk, x, y, 1.87, 0.33, 0.264, 0.364);
      b.box(brass, x, y + 0.08, 1.896, 0.345, 0.042, 0.392);
    }
  }
  b.box(s.trim, 0, 2.963, 1.798, 4.53, 0.821, 0.262);
  for (const sign of sides)
    b.box(brass, sign * 1.51, 3.1, 2.392, 0.081, 0.089, 1.105);
  b.box(s.sash, 0, 3.1, 2.878, 3.88, 0.615, 0.176);
  for (const sign of sides) {
    b.disc(brass, sign * 1.81, 3.108, 2.967, 0.052, 0.051);
    wallLamp(b.at(sign < 0 ? -0.226 : 2.049, 2.216, 2.045));
  }
  shopName(group, s, shop.name);
  const metres = b.stretch(
    1 / shopPlan.widthScale,
    1 / shopPlan.heightScale,
    1 / shopPlan.depthScale,
  );
  metres.box(s.trim, doorX, 4.16, 2.47, 2.88, 1.195, 0.17);
  const swing = shopDoor(
    metres.at(doorX, 0, front),
    group,
    s,
    shop.label,
    false,
    shop.name,
  );
  mat(metres.at(doorX, 0.071, 3.486));
  awning(b, s);
  if (shop.style !== "crispy") bladeSign(b.at(-2.056, 3.076, 1.901), s);
  return swing;
}
