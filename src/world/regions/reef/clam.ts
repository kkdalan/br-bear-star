import * as T from "three";
import { focus } from "../../../render/weather";
import { palaceZ, inlet, seafloor } from "./profile";

// A ribbed shell with an articulated hinge. The mantle, coloured lips and
// gold rim all sample the same surface so the outline remains continuous.
function valve(upper: boolean) {
  const shell = new T.Group();
  const ribs = new T.PlaneGeometry(1, 1, 222, 92),
    p = ribs.attributes.position;
  const colour = new Float32Array(p.count * 3);
  function fan(u: number, v: number) {
    const width = Math.pow(Math.max(0, Math.sin(Math.PI * v)), 0.56);
    const x = u * (0.25 + 32 * width * (0.91 + v * 0.26));
    const ray = Math.atan2(x, 57 * v + 5.5);
    const bone = 0.5 + 0.5 * Math.cos(48 * ray);
    const shade = 1 - Math.pow(Math.abs(u), 4);
    const growth = width * shade;
    const z = 56 * v + (0.38 + bone * 0.82) * v;
    const y = upper
      ? growth * (10.8 + bone * 1.85) + 0.34 + bone * 0.54
      : 0.066 +
        0.018 * growth +
        Math.pow(Math.abs(u), 16) * 0.61 +
        v ** 20 * 0.79 +
        bone * 0.066;
    return { x, y, z, bone, growth };
  }
  const pink = new T.Color(0xdb8995),
    lip = new T.Color(0xffddb9),
    rim = new T.Color(0xfffaf2);
  const tint = new T.Color();
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i) * 2,
      v = p.getY(i) + 0.5;
    const { x, y, z, bone, growth } = fan(u, v);
    p.setXYZ(i, x, y, z);
    const ripple =
      0.044 * Math.sin(z * 6.3 + 0.7 * Math.abs(x)) + 0.025 * Math.cos(16 * z);
    tint
      .copy(pink)
      .lerp(lip, 0.27 + 0.36 * bone + ripple)
      .lerp(rim, growth * 0.42 + bone * 0.24);
    tint.toArray(colour, 3 * i);
  }
  ribs.setAttribute("color", new T.BufferAttribute(colour, 3));
  ribs.computeVertexNormals();
  const nacre = new T.MeshPhysicalMaterial({
    vertexColors: true,
    side: T.DoubleSide,
    roughness: 0.35,
    iridescence: 0.78,
    iridescenceIOR: 1.44,
    clearcoat: 0.39,
  });
  const skin = new T.Mesh(ribs, nacre);
  skin.receiveShadow = true;
  shell.add(skin);
  const outline: T.Vector3[] = [];
  for (const s of [-1, 1])
    for (let i = 0; i <= 122; i++) {
      const p = fan(s, s < 0 ? i / 122 : 1 - i / 122);
      outline.push(new T.Vector3(p.x, p.y, p.z));
    }
  const ridge = new T.Mesh(
    new T.TubeGeometry(
      new T.CatmullRomCurve3(outline, true),
      320,
      0.32,
      8,
      true,
    ),
    new T.MeshStandardMaterial({ color: 0xffc499, roughness: 0.35 }),
  );
  shell.add(ridge);
  return shell;
}
export function giantClam(root: T.Group, palace: T.Group) {
  const hinge = new T.Group();
  hinge.name = "giant-clam";
  const floor = seafloor(0, palaceZ);
  hinge.position.set(0, floor, palaceZ);
  const top = valve(true),
    bottom = valve(false);
  top.name = "upper-valve";
  top.position.z = bottom.position.z = -27;
  hinge.add(top, bottom);
  root.add(hinge);
  // Pivot architecture about the seabed while the two valves part.
  const court = new T.Group();
  court.name = "inner-court";
  court.position.y = floor;
  court.add(palace);
  palace.position.y -= floor;
  root.add(court);
  let settled = false;
  return () => {
    const dx = focus.value.x,
      dz = focus.value.z + inlet - palaceZ,
      d = Math.hypot(dx, dz);
    const open = 1 - T.MathUtils.smootherstep(d, 36, 58);
    if (!settled || d >= 42) hinge.rotation.y = Math.atan2(dx, dz);
    settled = true;
    // Keep the hinge clear if a swimmer circles behind the open shell.
    top.visible =
      d > 32 || Math.cos(Math.atan2(dx, dz) - hinge.rotation.y) > -0.66;
    top.rotation.x = -1.1 * open;
    court.visible = open > 0.09;
    court.scale.y = 0.055 + 0.945 * T.MathUtils.smoothstep(open, 0.08, 0.93);
  };
}
