import { heightAt } from "../world/layout";
import * as T from "three";

export function selectionRing(scene: T.Scene) {
  const circle = new T.Group();
  const bands = [
    [0.69, 0.73, 0xfffaf0],
    [0.73, 0.79, 0xffb334],
    [0.79, 0.81, 0xfffaf0],
  ];
  for (const [inner, outer, color] of bands) {
    const band = new T.Mesh(
      new T.RingGeometry(inner, outer, 64),
      new T.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.92,
        depthWrite: false,
      }),
    );
    band.rotation.x = -Math.PI / 2;
    circle.add(band);
  }
  circle.visible = false;
  scene.add(circle);
  return (x: number, z: number) => {
    if (circle.visible && circle.position.x === x && circle.position.z === z)
      return;
    circle.visible = true;
    const base = heightAt(x, z);
    circle.position.set(x, base + 0.022, z);
    for (const band of circle.children) {
      const p = (band as T.Mesh).geometry.attributes.position;
      for (let i = 0; i < p.count; i++)
        p.setZ(i, heightAt(x + p.getX(i), z - p.getY(i)) - base);
      p.needsUpdate = true;
    }
  };
}
