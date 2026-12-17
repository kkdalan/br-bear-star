import { shopPlan, doorX, opening } from "./plan";
import { interior } from "./interior";
import {
  Box3,
  CanvasTexture,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  Vector3,
  type Scene,
} from "three";
import { group } from "../../core/shapes";
import { windowGarden } from "../botany/garden";
import { shops, town } from "../layout";
import { Bricks, milk, pi, porcelain, sides, sill } from "./kit";
import { balcony, cornice, masonry, windowBay } from "./windows";
import { type House, type Style, styles } from "./styles";
import { shopfront } from "./store";
import { roof } from "./roofs";

// The soft patch belongs to the house so it disappears with an occluding roof.
function contactShadow() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const c = canvas.getContext("2d")!;
  c.translate(128, 128);
  c.scale(35, 35);
  c.fillStyle = "#37212010";
  for (let i = 0; i < 9; i++) {
    const grow = 0.064 * i;
    c.beginPath();
    c.roundRect(
      -2.31 - grow,
      -1.98 - grow,
      4.62 + grow * 2,
      3.96 + grow * 2,
      0.13 + grow,
    );
    c.fill();
  }
  for (let i = 0; i < 8; i++) {
    c.beginPath();
    c.ellipse(
      -0.74,
      2.29,
      0.96 + i * 0.046,
      0.21 + i * 0.062,
      0,
      0,
      Math.PI * 2,
    );
    c.fill();
  }
  const shadow = new Mesh(
    new PlaneGeometry(256 / 35, 256 / 35),
    new MeshBasicMaterial({
      map: new CanvasTexture(canvas),
      transparent: true,
      depthWrite: false,
    }),
  );
  shadow.rotation.x = -pi / 2;
  shadow.position.y = 0.005;
  shadow.name = "shop-shadow";
  return shadow;
}
const footprint = contactShadow();

function base(b: Bricks, s: Style) {
  // Narrow paving underneath the pots, with a tiled edge along the walk.
  b.box(0x837264, 0, 0.009, 0, 4.785, 0.024, 3.996);
  for (let i = -5; i <= 5; i++) {
    b.box(
      i % 2 ? sill : 0xe7cfae,
      i * 0.432,
      0.013,
      2.217,
      0.422,
      0.021,
      0.735,
    );
    b.box(
      i % 3 ? 0xcfa985 : 0xc09572,
      i * 0.432,
      0.018,
      2.639,
      0.422,
      0.029,
      0.113,
    );
  }
  b.box(s.sash, 0, 0.234, 0, 4.569, 0.374, 3.628);
  b.box(sill, 0, 0.104, 0, 4.683, 0.141, 3.771);
  b.box(milk, 0, 0.455, 0, 4.596, 0.133, 3.741);
  for (const sign of sides) {
    const side = b.at(2.231 * sign, 0.411, 0, (sign * pi) / 2);
    masonry(side, s, 3.516, 2.927, 5);
    windowBay(side.at(0, 0.328, 0), s, true, true, true);
  }
  const back = b.at(0, 0.411, -1.77, pi);
  masonry(back, s, 4.438, 2.927, 6);
  for (const sign of sides)
    windowBay(back.at(sign * 0.978, 0.332, 0), s, false, sign < 0, true);

  // The bays share a shadowed core, but the shop window is set further back.
  b.box(s.joint, 0, 1.788, -0.122, 4.319, 3.188, 3.245);
  for (const side of sides)
    for (const end of sides) {
      for (let i = 0; i < 9; i++)
        b.box(
          i % 2 ? milk : porcelain,
          side * 2.14,
          0.679 + i * 0.303,
          end * 1.628,
          i % 2 ? 0.291 : 0.384,
          0.295,
          i % 2 ? 0.401 : 0.314,
        );
    }
}

function apartment(b: Bricks, s: Style) {
  b.box(s.joint, 0, 1.025, 0, 4.278, 2.049, 3.39);
  for (const sign of sides) {
    const end = b.at(0, 0, 1.763 * sign, sign < 0 ? pi : 0);
    masonry(end, s, 4.443, 2.104, 6);
    const side = b.at(2.231 * sign, 0, 0, (sign * pi) / 2);
    masonry(side, s, 3.524, 2.104, 5);
    for (const x of sides) {
      const arched = s.roofline !== "tower" || sign < 0;
      const bay = end.at(0.96 * x, 0.068, 0);
      windowBay(
        bay,
        s,
        arched,
        sign < 0 || x < 0,
        s.roofline === "terrace" && sign > 0,
      );
      if (sign > 0 && !arched) {
        const shade = bay.at(0, 1.764, 0.443, 0, 0, 0.59);
        for (let i = -1; i <= 1; i++)
          shade.box(
            i ? 0xbd4334 : 0xcb5140,
            i * 0.399,
            0,
            0,
            0.395,
            0.097,
            0.654,
          );
      }
      windowBay(side.at(x * 0.769, 0.036, 0), s, false, x === sign);
      for (let i = 0; i < 7; i++)
        b.box(
          i % 2 ? porcelain : milk,
          sign * 2.121,
          0.145 + i * 0.302,
          x * 1.655,
          i % 2 ? 0.311 : 0.422,
          0.292,
          i % 2 ? 0.439 : 0.307,
        );
    }
    if (sign > 0) {
      if (s.roofline === "crown") balcony(end.at(0, 0.021, 0), 3.526);
      else balcony(end.at(0.96, 0.017, 0), 1.508);
    }
  }
}

export function storefront(scene: Scene, shop: House) {
  const g = group(scene, shop.x, 0, shop.z);
  g.rotation.y = shop.z < town.z ? 0 : pi;
  g.scale.set(shopPlan.widthScale, shopPlan.heightScale, shopPlan.depthScale);
  g.name = "building";
  g.userData.shop = shop.style;
  const b = new Bricks(),
    s = styles[shop.style];
  const shadow = footprint.clone();
  shadow.raycast = () => {};
  g.add(shadow);
  base(b, s);
  shopfront(b, g, s, shop.name);
  cornice(b, s, 3.528);
  const double = shop.floors === 2;
  if (double) {
    apartment(b.at(0, 3.739, 0), s);
    cornice(b, s, 5.881);
  }
  const roofBase = double ? 6.092 : 3.739;
  const updateTime = roof(b.at(0, roofBase, 0), s, g);
  b.finish(g);
  windowGarden(g, shops.indexOf(shop));
  // A narrow clock tower should not obscure the entire view across the street.
  g.updateMatrix();
  function volume(
    x: number,
    z: number,
    halfWidth: number,
    halfDepth: number,
    base: number,
    top: number,
  ) {
    return new Box3(
      new Vector3(x - halfWidth, base, z - halfDepth),
      new Vector3(x + halfWidth, top, z + halfDepth),
    ).applyMatrix4(g.matrix);
  }
  const volumes = [
    volume(0, 0, 2.46, 2.04, 0, roofBase),
    volume(0, 2.31, 2.16, 0.42, 2.05, 2.88),
    volume(
      0,
      0,
      2.31,
      1.8,
      roofBase,
      roofBase +
        (s.roofline === "gable" ? 1.55 : s.roofline === "tower" ? 0.65 : 1.25),
    ),
  ];
  if (s.roofline === "tower")
    volumes.push(volume(-1.227, 0.898, 1, 1, roofBase, roofBase + 3.6));
  const room = interior(s);
  room.position.copy(g.position);
  room.rotation.copy(g.rotation);
  scene.add(room);
  const face = shop.z < town.z ? 1 : -1;
  g.userData.occluder = {
    volumes,
    cutaway(actor: Vector3) {
      const x = (actor.x - shop.x) * face,
        z = (actor.z - shop.z) * face;
      room.visible =
        Math.abs(x) < shopPlan.halfWidth &&
        z > -shopPlan.halfDepth &&
        (z < shopPlan.halfDepth ||
          (z < 3.75 && Math.abs(x - doorX) < opening / 2));
      return room.visible;
    },
  };
  return updateTime;
}
