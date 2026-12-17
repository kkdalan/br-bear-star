import { styles } from "../world/buildings/styles";
import {
  cherry,
  grassEdge,
  hill,
  parasols,
  radius,
  shops,
  street,
  trail,
  trees,
  windmill,
} from "../world/layout";

export const units = 8.3;
const shade = "#327d6552";
const toHex = (value: number) => "#" + value.toString(16).padStart(6, "0");
function at(x: number, z: number, svg: string, scale = 1) {
  return `<g transform="translate(${x * units} ${z * units}) scale(${scale})">${svg}</g>`;
}
function tree(x: number, z: number) {
  const pink = cherry(x, z);
  const dark = pink ? "#d58387" : "#408b69",
    light = pink ? "#ffb5ba" : "#68bc73",
    high = pink ? "#ffe0c9" : "#a5da77";
  return at(
    x,
    z,
    `<ellipse cy="4" rx="15" ry="6" fill="${shade}"/>
    <path stroke="#96623b" stroke-width="5" stroke-linecap="round" d="M0 2v-14"/>
    <path fill="${dark}" d="M-6-5q-13 0-9-13q1-5 5-6q1-10 12-9q11 0 10 12q6 1 4 10q-2 8-14 6Z"/>
    <path fill="${light}" d="M-6-9q-12-1-9-11q2-5 6-6q2-10 12-9q10 1 9 11q6 3 2 10q-6 7-20 5Z"/>
    <path fill="${high}" d="M-11-22q3-2 4-6q5-9 12-3q1 4-5 4q-3 0-5 5t-6 0"/>
    <circle cx="7" cy="-16" r="2" fill="${high}"/>`,
    0.93 + 0.16 * Math.sin(x),
  );
}
function house(s: (typeof shops)[number]) {
  const style = styles[s.style];
  const h = s.floors === 2 ? 8 : 0;
  return at(
    s.x,
    s.z,
    `<ellipse cy="6" rx="24" ry="7" fill="${shade}"/>
    <rect x="-19" y="${-20 - h}" width="38" height="${28 + h}" rx="3" fill="#bb9261"/>
    <rect x="-19" y="${-21 - h}" width="38" height="${26 + h}" rx="3" fill="${toHex(style.light)}"/>
    <path fill="#b97151" d="M9 ${-23 - h}v-10h6v12"/>
    <g transform="translate(0 ${-h})"><path fill="#965f46" d="M-23-14l7-14h32l7 14v3h-46Z"/>
    <path fill="${toHex(style.roof)}" d="M-23-15l7-14h32l7 14Z"/>
    <path stroke="#ffffff66" stroke-width="2" d="M-15-28h30M-13-26l-3 10M-5-26l-1 10M4-26l1 10M13-26l3 10"/></g>
    ${h ? '<path stroke="#7eb5b4" stroke-width="5" stroke-dasharray="6 3" d="M-13-14h28"/>' : ""}
    <path fill="#955839" d="M7 5V-5Q11-10 15-5V5Z"/><path fill="#69b0b2" d="M-15-5h7v7h-7ZM-6-5h7v7h-7Z"/>
    <path stroke="#ffeac5" stroke-width="5" d="M-16-7h19"/><path stroke="${toHex(style.stripe)}" stroke-dasharray="4 3" stroke-width="5" d="M-16-7h19"/>`,
  );
}
function umbrella(s: (typeof parasols)[number]) {
  return at(
    s.x,
    s.z,
    `<ellipse cx="3" cy="3" rx="17" ry="5" fill="#ce975c63"/>
  <path stroke="#a8744d" d="M0 3v-20" stroke-width="3"/>
  <path fill="#fffdf0" d="M-23-11Q0-42 23-11Q18-5 12-10Q7-5 0-10Q-6-5-12-10Q-18-5-23-11"/>
  <path fill="${toHex(s.color)}" d="M-23-11Q-11-26 0-27Q-8-24-12-10Q-18-5-23-11M-6-9Q-4-23 0-27Q6-23 7-8Q0-7-6-9M0-27Q11-26 23-11Q18-5 12-10Q8-24 0-27"/>
  <circle cy="-27" r="2.5" fill="#dc8348"/>`,
  );
}
function mill() {
  return at(
    windmill.x,
    windmill.z,
    `<ellipse cy="6" rx="26" ry="7" fill="${shade}"/>
  <path fill="#fff4d9" stroke="#cf8b57" stroke-width="2" d="M-17 4l5-36h24l5 36Z"/>
  <path fill="#ff8159" d="M-20-31Q-11-47 0-51Q11-47 20-31Z"/>
  <path fill="#9c5942" d="M-6 4V-6a6 6 0 0 1 12 0V4"/>
  <g transform="translate(0 -28) rotate(32)" stroke="#8e593d" stroke-width="2" stroke-linejoin="round" fill="#fff5cd">
  ${[0, 90, 180, 270].map((a) => `<path transform="rotate(${a})" d="M0 0V-35H9L7-11H0M0-28H8M0-20H8"/>`).join("")}
  <circle r="5" fill="#ffc755"/></g>`,
  );
}
function meadow() {
  let output = "";
  for (let i = 0; i < 185; i++) {
    const a = i * 2.39996,
      d = Math.sqrt((i + 0.5) / 185) * 23;
    const x = Math.cos(a) * d,
      z = Math.sin(a) * d;
    if (z < -15 || (z > 5 && x > 0 && z < 20) || Math.hypot(x + 13, z - 8) < 6)
      continue;
    output += at(
      x,
      z,
      i % 4
        ? '<path fill="none" d="M-3 0l-2-3m5 3v-5m3 5 2-3" stroke="#6ea85e" stroke-linecap="round" stroke-width="1.8" opacity=".57"/>'
        : `<path fill="${i % 3 ? "#ffffea" : "#ffb8a7"}" d="M0-2C-4-9-9 0-3 0C-9 5 0 8 0 3C5 9 9 0 3 0C9-6 0-8 0-2"/><circle r="2.2" fill="#ffb93c"/>`,
      0.7 + 0.27 * Math.cos(i),
    );
  }
  return output;
}
function coast() {
  // Small offshore details are decorative. Only the main island accepts a destination.
  return `<g fill="none" stroke-linecap="round" stroke="#ecfffb" stroke-width="3" opacity=".86">
    <path d="M-280-115q8-10 16 0q8-10 16 0M-316-86q7-9 14 0q7-9 14 0M229-140q7-9 14 0q7-9 14 0"/>
    <path d="M-246 175h30m-45-11h16M257 136h29m-7 8h18M-170-199h36M170-205h27"/>
  </g>
  <g transform="translate(-307 40)">
    <ellipse rx="55" ry="13" fill="#d6fff3"/><ellipse rx="49" ry="11" fill="#eed49a"/>
    <path fill="#7fbe74" d="M-46 0C-40-26 35-37 46 0Q0 13-46 0"/>
    <path fill="#fff7dd" d="M-16-10l7-53h18l7 53Z"/><path fill="#ed7556" d="M-12-42l2-15h20l2 15Z"/>
    <rect x="-11" y="-78" width="22" height="18" fill="#ffdf6e" stroke="#497574" stroke-width="4"/>
    <path fill="#ec7057" d="M-17-78L0-94l17 16Z"/><path stroke="#497574" stroke-width="5" d="M-16-60h32m-16 40v-10"/>
    <path stroke="#f7ffff" fill="none" stroke-linecap="round" stroke-width="3" d="M-32 21h24m16-1h15"/>
  </g>
  <g transform="translate(300 21) rotate(6)">
    <ellipse rx="48" ry="9" fill="#c8f5e8"/>
    <path stroke="#855e4b" stroke-width="4" d="M-3-5v-65"/>
    <path fill="#fff9e8" d="M-8-62Q-21-44-35-18h27ZM1-55Q25-34 30-17H1Z"/>
    <path fill="#ef7e59" d="M-2-71l22 6-22 7ZM-37-12h75L24 2h-47Z"/>
    <path stroke="white" stroke-width="3" d="M-30-7h59"/>
  </g>`;
}

export function chartArt() {
  const r = radius * units;
  const hx = hill.x * units,
    hz = hill.z * units;
  return `<defs>
    <linearGradient id="lawn" x2="0" y2="1"><stop stop-color="#bde486"/><stop offset="1" stop-color="#9ed574"/></linearGradient>
    <linearGradient id="sandy" x2=".1" y2=".9"><stop stop-color="#ffeab3"/><stop offset="1" stop-color="#ffce83"/></linearGradient>
  </defs>
  <g class="offshore">${coast()}</g>
  <circle r="${r + 21}" fill="#89e5d1" opacity=".88"/>
  <circle r="${r + 12}" fill="#b4f5df"/>
  <circle r="${r + 7}" fill="#f2fff2"/>
  <circle r="${r + 2}" cy="4" fill="#dfa462"/>
  <circle r="${r}" fill="url(#sandy)"/>
  <polygon points="${grassEdge.map(([x, z]) => (x * units).toFixed(1) + "," + (z * units).toFixed(1)).join(" ")}" fill="url(#lawn)" stroke="#8bc16d" stroke-width="3"/>
  ${[0, 1, 2].map((i) => `<circle cx="${hx}" cy="${hz}" r="${(hill.radius - 2.3 * i) * units}" fill="${["#8dc96f", "#78b866", "#a7d873"][i]}" stroke="#e3ed945c" stroke-width="3"/>`).join("")}
  ${meadow()}
  <g transform="scale(${units})" fill="none" stroke-linecap="round">
   <path d="${trail}" stroke="#debc7d" stroke-width="1.92"/>
   <path d="${trail}" stroke="#ffdfa3" stroke-width="1.52"/>
   <path d="${street}" stroke="#ffde9d" stroke-width="5.7"/>
   <path d="${street}" stroke="#fff0c8" stroke-width=".48" stroke-dasharray=".48 1.08"/>
  </g>
  ${parasols.map(umbrella).join("")}
  ${trees.map(([x, z]) => tree(x, z)).join("")}
  ${mill()}
  ${shops.map(house).join("")}
  <g fill="#f8975d" stroke-linejoin="round" stroke="#f8975d" stroke-width="2">
    <path id="starfish" d="M0-8 2-2 8-2 3 2 5 8 0 4 -5 8 -3 2 -8-2 -2-2Z" transform="translate(-117 -167) rotate(-20)"/>
    <use href="#starfish" transform="translate(206 -14)"/>
    <use href="#starfish" transform="translate(-55 21) scale(.86)"/>
  </g>`;
}
