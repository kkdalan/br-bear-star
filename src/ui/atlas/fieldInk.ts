import type { Object3D } from "three";
import { facing, front } from "../../world/buildings/dimensions";
import { doorX } from "../../world/buildings/plan";
import { flights } from "../../world/regions/crown/stairs";
import { centres } from "../../world/geography/plan";
import { passageBlocked, practiceSpot } from "../../world/chapter";
import type { Exploration } from "../../world/exploration";
import { mushroomPatches, woodlandPacks } from "../../world/habitats";
import { briars } from "../../world/thicket";
import { shops, windmill } from "../../world/regions/honey-bay/plan";
import { sheet, type Page } from "./sketchbook";

// Miniatures are anchored at ground level. Keep the same warm ink as the atlas.
const roof = '<path fill="#c66a45" d="M-17-14 0-28 17-14 14-12 0-23-14-12Z"/>';
const house =
  '<path fill="#ffe3ae" d="M-13 0V-14L0-25 13-14V0Z"/>' +
  roof +
  '<path fill="#87503b" d="M-3 0v-10h6V0"/><path stroke="#619c94" stroke-width="4" d="M-9-10v5m18-5v5"/>';
const trunk =
  '<path fill="#a97846" d="M-15 0Q-7-7-10-22L-16-29-6-26H8L15-30 10-22Q8-4 15 0L7-2 3 0-5-2Z"/><path fill="#759849" d="M-9-19C-22-15-24-29-15-31Q-16-38-7-36C-4-46 9-43 10-36Q21-37 17-29C25-22 15-15 8-20Q1-16-9-19Z"/><path stroke="#d4d987" fill="none" d="M-15-27q2-6 8-4m5-5q5-4 8 1"/>';
const icons: Record<string, string> = {
  school:
    house +
    '<path fill="#fbe8b9" d="M-6-17v-12h12v12Z"/><path fill="#9a4437" d="M-9-29 0-36 9-29Z"/><circle cy="-23" r="3.5" fill="white"/><path d="M0-26v3h2"/>',
  target:
    '<path d="M-7 0 0-17 7 0" fill="none" stroke-width="3"/><circle cy="-17" r="12" fill="#bc4134"/><circle cy="-17" r="8" stroke="none" fill="#fff6dc"/><circle cy="-17" r="4" fill="#c33f33" stroke="none"/>',
  arch: '<path fill="#85643c" d="M-16 0Q-17-28 0-28T16 0H11Q10-21 0-21T-11 0Z"/><path fill="#668952" d="M-18-13Q-22-22-14-23Q-13-32-5-29Q0-37 7-29Q16-30 14-23Q21-23 17-13L11-17Q2-24-10-17Z"/><path fill="#ffdc83" d="M-11-17h22v8h-22z"/>',
  camp: '<path fill="#e0a256" d="M-19-1-6-24 7-22 18-2 6 0Z"/><path fill="#fff0c8" d="M-19-1-6-24 6 0Z"/><path fill="#80553b" d="M-12-1-6-14 0 0Z"/><path fill="#ee7133" d="M14 1Q6-2 13-8L14-14Q25 0 14 1Z"/>',
  elder:
    trunk +
    '<path fill="#74ff93" d="m-8-17 6 3-4 2Zm16 0-6 3 4 2Z"/><path d="M-5-6q5-6 10 0" fill="none"/>',
  hollow:
    trunk +
    '<path fill="#42362c" stroke="#e1b274" d="M-7 0Q-8-16 0-16T7 0"/><path fill="#fcdb86" stroke="none" d="M-4 0Q-3-8 0-8T4 0"/>',
  inn: '<path fill="#ffe3ab" d="M-14-16H14V0H-14Z"/><path fill="#465763" d="M-19-15Q-11-18-9-25H9Q11-18 19-15Z"/><path d="M-6-14V0M0-14V0M6-14V0M-6-7H6"/><path stroke="#bc3525" stroke-width="6" d="M-13-12v5m26-5v5"/>',
  king: '<path fill="#f9bd44" d="M-12-3-17-22-7-14 0-27 7-14 17-22 12-3Z"/><path d="M-12-7H12"/><circle cy="-13" r="3" fill="#469f91"/>',
  bell: '<path fill="#ffc85c" d="M-12-5Q-8-9-8-16C-8-29 8-29 8-16Q8-9 12-5ZM-3-5Q0 3 3-5Z"/><path d="M0-23v-6"/>',
  bridge:
    '<path fill="#dbb279" d="M-8-18H8V18H-8z"/><path d="M-8-13H8M-8-7H8M-8 0H8M-8 7H8M-8 13H8"/><path stroke="#a94a45" stroke-width="3" d="M-8-18V18M8-18V18"/>',
  arena:
    '<ellipse cy="-5" rx="17" ry="7" fill="#ffe8ab"/><path fill="#ce8419" d="M0-26 3-17 13-17 5-11 8-3 0-8-8-3-5-11-13-17-3-17Z"/>',
  mushroom:
    '<path fill="#ffe4b4" d="M-6-14Q-11 2 0 0T6-14Z"/><path fill="#984970" d="M-16-12C-12-34 12-34 16-12Q13-6-16-12Z"/><path stroke="#fff2cc" stroke-linecap="round" stroke-width="5" d="M-8-16h.1M0-22h.1M7-15h.1"/>',
  bee: '<path fill="#ebf9ef" d="M0-12C-30-14-10-38 0-12C10-38 30-14 0-12Z"/><ellipse fill="#ffcb47" cy="-9" rx="10" ry="7"/><path stroke-width="4" d="M-4-15V-3M3-15V-3"/>',
  wolf: '<path fill="#90898a" d="M-13-13-15-28-5-21H5L15-28 13-13 15-8 0 0-15-8Z"/><path fill="#fff2d4" d="M-11-11 0-6 11-11 0 0Z"/><path stroke-width="3" d="M-8-15l4 2m12-2-4 2M-2-6h4"/>',
  wood: '<path fill="#a57950" d="M-12 0-9-14-17-23-8-19-5-29 0-17 12-24 8-14 13 0Z"/><path fill="#170c08" stroke="none" d="M-7-14Q-3-14-1-10Q-6-10-7-14ZM7-14Q3-14 1-10Q6-10 7-14Z"/>',
  shop: house,
  mill:
    '<path fill="#ffe7c5" d="M-9 0-6-21H6L9 0Z"/><path fill="#cc6542" d="M-9-20 0-29 9-20Z"/>' +
    [0, 90, 180, 270]
      .map(
        (a) =>
          '<path transform="rotate(' +
          a +
          ' 0 -17)" fill="#fdf2c7" d="M0-17 8-29 13-24Z"/>',
      )
      .join(""),
};
const names: Record<string, string> = {
  school: "蜜灣學校",
  target: "練習靶",
  arch: "迷霧之森",
  camp: "月光營地",
  elder: "千年神木妖",
  hollow: "神木樹洞",
  inn: "聽楓宿",
  king: "星冠國王",
  bell: "祈願鈴",
  mill: "風車",
  bridge: "薔薇古橋",
  arena: "星冠試煉庭",
  mushroom: "毒香菇",
  bee: "荊棘毒蜂",
  wolf: "惡狼",
  wood: "枯木精",
};
const fmt = (n: number) => +n.toFixed(2);

function thorns(page: Page) {
  const { paper, scale } = sheet(page);
  const points = briars.map((b) => paper(b.x, b.z));
  const d = "M" + points.map((p) => fmt(p.x) + " " + fmt(p.y)).join("L");
  const width = Math.max(4, scale * 1.6);
  const leaves = points
    .map(({ x, y }, i) => {
      if (
        i % (page ? 1 : 4) ||
        !points[i + 1] ||
        x < -24 ||
        x > 1560 ||
        y < -24 ||
        y > 1048
      )
        return "";
      const next = points[i + 1],
        angle = (Math.atan2(next.y - y, next.x - x) * 180) / Math.PI;
      return `<use href="#atlas-leaf" transform="translate(${fmt(x)} ${fmt(y)}) rotate(${fmt(angle)}) scale(${width / 5} ${((i % (page ? 2 : 8) ? -1 : 1) * width) / 5})"/>`;
    })
    .join("");
  return `<g data-site="荊棘藤蔓" fill="none" stroke-linecap="round" stroke-linejoin="round"><title>荊棘藤蔓</title><defs><g id="atlas-leaf" stroke="#384829" stroke-width=".78"><path d="M-2 0Q-5-5 2-6Q3-2-2 0" fill="#8ba34b"/><path d="M1 0 4 3 3 0" fill="#af7247"/></g></defs><path stroke="#fff3ca" stroke-width="${width + 2}" d="${d}"/><path stroke="#39492a" stroke-width="${width}" d="${d}"/><path stroke="#879341" stroke-width="${width * 0.43}" d="${d}"/>${leaves}</g>`;
}

// The same chart is moved between the quick map and the menu. Do not bake
// mutable story state into the cached parchment or the exploration mask.
export function fieldInk(svg: SVGSVGElement, scene: Object3D) {
  const wall = svg.querySelector("#map-thicket")!,
    objects = svg.querySelector("#map-objects")!;
  let last: Page | null = null;
  return (
    page: Page,
    zoom: number,
    labels: number[][],
    exploration: Exploration,
  ) => {
    const surface = !page || page.layer === "surface";
    if (page !== last) {
      wall.innerHTML = surface ? thorns(page) : "";
      last = page;
    }
    if (!surface) {
      objects.replaceChildren();
      return;
    }
    const { paper, scale } = sheet(page),
      density = scale * zoom;
    let markup = "";
    if (density >= 4 && (!page || page.id === "crown")) {
      const { x, y } = paper(centres.crown[0], centres.crown[1]);
      for (const { vx, vz, inner, outer, width } of flights) {
        let lines = "";
        for (let r = inner + 1; r < outer; r += 1)
          lines += `M${-width / 2} ${r}h${width}`;
        markup += `<g data-site="王城石階" transform="translate(${x} ${y}) rotate(${(Math.atan2(-vx, vz) * 180) / Math.PI}) scale(${scale})" stroke="#806955" stroke-width=".22"><rect x="${-width / 2}" y="${inner}" width="${width}" height="${outer - inner}" fill="#eddabd"/><path d="${lines}"/></g>`;
      }
    }
    const draw = (
      kind: string,
      x: number,
      z: number,
      label = names[kind],
      at = [x, z],
    ) => {
      const { x: u, y: v } = paper(x, z);
      if (u < 0 || u > 1536 || v < 0 || v > 1024) return;
      const habitat = ["bee", "wood", "wolf", "mushroom"].includes(kind);
      const small =
        habitat || ["target", "bell", "king", "shop", "arena"].includes(kind);
      if (
        (habitat && density < 6) ||
        (small && !habitat && density < 5) ||
        (kind === "arena" && density < 10)
      )
        return;
      const faint =
        exploration.ink(x, z) === 0
          ? 'filter="url(#graphite)" opacity=".82"'
          : "";
      const factor =
        kind === "bridge"
          ? scale / 3
          : (page ? 1.5 : 0.67) * Math.pow(zoom, -0.68) * (small ? 0.72 : 1);
      const textSize = (page ? 22 : 17) / Math.pow(zoom, 0.86);
      const right =
        kind === "bridge" ||
        kind === "inn" ||
        kind === "school" ||
        kind === "king";
      const tx = right ? u + 22 * factor : u - 22 * factor,
        ty = v - (kind === "elder" || kind === "hollow" ? 22 : 8) * factor;
      const start = markup.length;
      markup += `<g data-site="${label}" data-at="${at.join(",")}"><title>${label}</title><g ${faint} transform="translate(${u} ${v}) scale(${factor})" stroke="#533e2b" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round">${icons[kind]}</g>`;
      if (density >= (small ? 12 : 2.6)) {
        const mid = tx + ((right ? 1 : -1) * label.length * textSize) / 2;
        const free = !labels.some(
          ([a, b]) =>
            Math.abs(a - mid) < textSize * (label.length / 2 + 3) &&
            Math.abs(b - ty) < textSize * 1.6,
        );
        if (free && mid > 0 && mid < 1536) {
          markup += `<text x="${tx}" y="${ty}" font-size="${textSize}" text-anchor="${right ? "start" : "end"}" fill="#66402c" stroke="#fff6df" stroke-width="${textSize * 0.29}" paint-order="stroke" stroke-linejoin="round">${label}</text>`;
          labels.push([mid, ty]);
        }
      }
      markup += "</g>";
      if (kind === "bridge")
        markup = markup.slice(start) + markup.slice(0, start);
      labels.push([u, v - 14 * factor]);
    };
    for (const node of scene.children) {
      const kind = node.userData.atlas;
      if (kind)
        draw(
          kind === "elder" && !passageBlocked() ? "hollow" : kind,
          node.position.x,
          node.position.z,
          undefined,
          kind === "school" || kind === "target" ? practiceSpot() : undefined,
        );
    }
    if (density >= 5) {
      draw("mill", windmill.x, windmill.z);
      for (const s of shops)
        if (s.kind !== "home" && page?.id !== "home")
          draw("shop", s.x, s.z, s.label, [
            s.x + facing(s) * doorX,
            s.z + facing(s) * (front + 1.5),
          ]);
    }
    if (density >= 6) {
      for (const [x, z] of mushroomPatches) draw("mushroom", x, z);
      for (const {
        kind,
        sites: [[x, z], [u, v]],
      } of woodlandPacks)
        draw(kind, (x + u) / 2, (z + v) / 2);
    }
    objects.innerHTML = markup;
  };
}
