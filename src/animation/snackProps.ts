import * as T from "three";
import { ball, group, shape } from "../core/shapes";

export function makeSnackProps(body: T.Group) {
  const props = group(body);
  props.name = "snack-props";
  const crumbs = Array.from({ length: 7 }, (_, i) =>
    shape(
      props,
      new T.IcosahedronGeometry(0.019 + 0.006 * (i % 3)),
      i % 2 ? 0xffd184 : 0xde843a,
    ),
  );
  const outline = new T.Shape();
  outline.moveTo(0, -0.14);
  outline.bezierCurveTo(-0.33, 0.085, -0.085, 0.217, 0, 0.077);
  outline.bezierCurveTo(0.085, 0.217, 0.33, 0.085, 0, -0.14);
  crumbs.forEach((crumb) => (crumb.name = "crumb"));
  const heart = group(props);
  heart.name = "heart";
  shape(
    heart,
    new T.ExtrudeGeometry(outline, {
      depth: 0.025,
      bevelSize: 0.018,
      bevelThickness: 0.018,
      bevelSegments: 4,
    }),
    new T.MeshStandardMaterial({
      color: 0xff506e,
      roughness: 0.35,
      emissive: 0x631329,
    }),
  );
  ball(heart, 0xffebdf, -0.085, 0.075, 0.049, 0.028, 0.017, 0.009).rotation.z =
    0.6;
  return { props, heart, crumbs };
}
