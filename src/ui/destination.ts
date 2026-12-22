import { shoals } from "../world/regions/lagoon/shoals";
import { pearlLight } from "../world/regions/lagoon/channels";
import { activeLayer } from "../world/archipelago/regions";
import { seaLevel } from "../world/regions/lagoon/basin";
import { heightAt, groundNormal } from "../world/layout";
import * as T from "three";

export function destination(scene: T.Scene) {
  const marker = new T.Group();
  marker.visible = false;
  scene.add(marker);
  const ring = new T.Mesh(
    new T.RingGeometry(0.33, 0.39, 48),
    new T.MeshBasicMaterial({
      color: 0xfff8df,
      transparent: true,
      opacity: 0.96,
      depthWrite: false,
    }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.025;
  marker.add(ring);

  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  ctx.shadowColor = "#613e2a75";
  ctx.shadowBlur = 7;
  ctx.shadowOffsetY = 4;
  ctx.fillStyle = "#fff8e6";
  ctx.beginPath();
  ctx.moveTo(64, 116);
  ctx.bezierCurveTo(57, 116, 17, 77, 17, 53);
  ctx.arc(64, 53, 47, Math.PI, 2 * Math.PI);
  ctx.bezierCurveTo(111, 77, 71, 116, 64, 116);
  ctx.fill();
  ctx.shadowColor = "transparent";
  ctx.fillStyle = "#fff4d9";
  ctx.beginPath();
  ctx.arc(64, 53, 39, 0, 2 * Math.PI);
  ctx.fill();
  ctx.fillStyle = "#ef7417";
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(64 + s * 21, 48, 5.5, 8, s * 0.42, 0, 2 * Math.PI);
    ctx.ellipse(64 + s * 8, 37, 6, 8.5, s * 0.14, 0, 2 * Math.PI);
    ctx.fill();
  }
  ctx.fill(new Path2D("M46 66Q64 34 82 66C87 81 71 74 64 74S41 81 46 66"));
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  const pin = new T.Sprite(
    new T.SpriteMaterial({ map: texture, depthWrite: false }),
  );
  pin.center.set(0.5, 0.09);
  marker.add(pin);
  return {
    show(point: T.Vector3, cloud = false) {
      if (
        activeLayer === "surface" &&
        Math.hypot(
          point.x - shoals.x - pearlLight.x,
          point.z - shoals.z - pearlLight.z,
        ) <= pearlLight.r
      ) {
        marker.visible = false;
        return;
      }
      const y = heightAt(point.x, point.z, cloud);
      marker.position.set(point.x, Math.max(y, seaLevel), point.z);
      ring.quaternion.setFromUnitVectors(
        new T.Vector3(0, 0, 1),
        groundNormal(point.x, point.z, cloud),
      );
      marker.visible = true;
    },
    hide() {
      marker.visible = false;
    },
    update(t: number, camera: T.Camera) {
      const size = T.MathUtils.clamp(
        camera.position.distanceTo(marker.position) * 0.037,
        0.29,
        0.95,
      );
      pin.scale.setScalar(size);
      pin.position.y = 0.13 + 0.05 * Math.sin(t * 5);
      ring.scale.setScalar(0.93 + 0.085 * Math.sin(t * 5));
    },
  };
}
