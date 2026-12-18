const paths = {
  quests: '<rect x="4" y="4" width="16" height="18" rx="3"/><rect x="8" y="2" width="8" height="5" rx="2" fill="currentColor" stroke="none"/><path d="m8 12 1.5 1.5 3-3M15 12h1.5M8 17h8"/>',
  watch: '<circle cx="12" cy="12" r="7"/><path d="m8 6 1-4h6l1 4M8 18l1 4h6l1-4M12 8v4l2 1"/>',
  food: '<path d="M4 3v5a4 4 0 0 0 8 0V3M8 3v18M20 21V3q-5 2-5 10h5"/>',
  tools: '<path d="M3 8h18v11q0 2-2 2H5q-2 0-2-2zM8 8V5q0-2 2-2h4q2 0 2 2v3M3 13h7m4 0h7"/><rect x="10" y="12" width="4" height="4" rx="1"/>',
  sound: '<path d="M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6M19 5.6q6 6.4 0 12.8"/>',
  mute: '<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/>',
  travel:
    '<rect x="2" y="7" width="20" height="13" rx="3"/><path d="M9 7V4h6v3M7 7v13m10-13v13M6 20v1m12-1v1"/>',
  characters:
    '<g fill="currentColor" stroke="none"><ellipse cx="4" cy="10" rx="2.3" ry="3.1" transform="rotate(-22 4 10)"/><ellipse cx="9" cy="5.8" rx="2.4" ry="3.25"/><ellipse cx="15" cy="5.8" rx="2.4" ry="3.25"/><ellipse cx="20" cy="10" rx="2.3" ry="3.1" transform="rotate(22 20 10)"/><path d="M12 10c-3 0-4 2.7-6.1 5-3 3.3-1 7.2 3.2 6 1.7-.5 4.1-.5 5.8 0 4.2 1.2 6.2-2.7 3.2-6-2.1-2.3-3.1-5-6.1-5"/></g>',
  bag: '<path d="M9 5V4a3 3 0 0 1 6 0v1M4 19v-7a8 7 0 0 1 16 0v7q0 3-3 3H7q-3 0-3-3z"/><rect x="7.5" y="13" width="9" height="6" rx="1.6"/><path d="M10 9h4m1 4v2"/>',
  map: '<path d="M2 6l6.6-3 6.8 3L22 3v15l-6.6 3-6.8-3L2 21zM8.6 3v15m6.8-12v15"/>',
  settings:
    '<path d="m10 2-.6 2.6-2.1 1.2L4.8 5 2 9.4l2.1 1.9v2L2 15.1l2.7 4 2.5-.7 2.2 1.3.6 2.3h4l.6-2.3 2.2-1.3 2.5.7 2.7-4-2.1-1.8v-2L22 9.4 19.2 5l-2.5.8-2.1-1.2L14 2z"/><circle cx="12" cy="12" r="3.5"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16" stroke-width="2.4"/>',
  heart:
    '<path fill="currentColor" stroke="none" d="M12 22C2 15 .4 11 1.4 7.2 3 1 9 1 12 5c3-4 9-4 10.6 2.2C23.6 11 22 15 12 22"/>',
  shirt:
    '<path d="M8 3 2 6.5l2 5.7L7 11v10h10V11l3 1.2 2-5.7L16 3a4 4 0 0 1-8 0Z"/>',
  pin: '<path d="M12 22C7 17 4 13 4 9a8 8 0 1 1 16 0c0 4-3 8-8 13z"/><circle cx="12" cy="9" r="2.7"/>',
  help: '<circle cx="12" cy="12" r="9.5"/><path d="M9 9c0-4 6-4 6 0 0 2.4-3 2-3 4.5m0 3H12.1"/>',
  display:
    '<rect x="2" y="4" width="20" height="14" rx="3"/><path d="M8 21h8m-4-3v3"/>',
  mouse: '<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/>',
  keys: '<rect x="1" y="5" width="22" height="14" rx="3"/><path d="M5 10h.2m4.5 0h.2m4.5 0h.2m4.4 0h.2M8 14h8"/>',
  rotate:
    '<path d="M6 15C.5 13 .5 9 6 7s14-1 16 3.5c1 4-5 6.5-11 6.5m3.5-3.5L11 17l3.5 3.5"/>',
  check: '<path d="m5 12 5 5L20 6" stroke-width="3"/>',
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6" stroke-width="2.5"/>',
};
export type Icon = keyof typeof paths;
export function icon(name: Icon) {
  return (
    '<svg class="menu-icon" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">' +
    paths[name] +
    "</svg>"
  );
}
