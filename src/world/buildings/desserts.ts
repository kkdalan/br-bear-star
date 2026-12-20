import * as T from "three";
import { modelPreviews } from "../../ui/foodPreviews";
import { platedDish } from "../../food/plates";
import { Bricks, brass, milk } from "./kit";

export function dessertGallery(room: T.Group, b: Bricks, wall: number) {
  const flavors = [
    "cocoa",
    "mango",
    "strawberry",
    "matcha",
    "blueberry",
    "donut",
  ] as const;
  const papers = [
    "#f1cab0",
    "#ffe593",
    "#ffb8c7",
    "#c5e3b0",
    "#cebaf1",
    "#b8e7e1",
  ];
  const canvases = flavors.map(() => document.createElement("canvas"));
  const prints = canvases.map((canvas, i) => {
    const map = new T.CanvasTexture(canvas);
    map.colorSpace = T.SRGBColorSpace;
    return new T.MeshBasicMaterial({ map });
  });
  const layouts = [
    [-2.61, 2.5, 1.23, -0.06],
    [-1.21, 3.2, 0.96, 0.04],
    [0.24, 2.72, 1.35, -0.03],
    [-1.17, 1.78, 0.96, 0.08],
    [1.83, 3.34, 0.98, 0.07],
    [3, 3.15, 0.82, -0.1],
  ];
  layouts.forEach(([x, y, r, roll], i) => {
    const frame = b.at(x, y, wall + 0.22, 0, roll);
    frame.box(i % 2 ? brass : 0x853552, 0, 0, 0, r + 0.21, r + 0.21, 0.09);
    frame.box(milk, 0, 0, 0.046, r + 0.135, r + 0.135, 0.035);
    const photo = new T.Mesh(new T.PlaneGeometry(r, r), prints[i]);
    photo.position.z = 0.067;
    photo.name = "dessert-" + flavors[i];
    frame.mount(room).add(photo);
  });
  room.userData.preparePhotos = (renderer: T.WebGLRenderer) => {
    modelPreviews(
      renderer,
      canvases,
      flavors.map((id, i) => () => {
        const plate = platedDish(id),
          group = new T.Group();
        plate.rotation.set(i === 5 ? 0.92 : 0.26, i * 0.52, 0);
        group.add(plate);
        return group;
      }),
    );
    canvases.forEach((canvas, i) => {
      const ctx = canvas.getContext("2d")!,
        w = canvas.width;
      ctx.globalCompositeOperation = "destination-over";
      ctx.fillStyle = "#84493844";
      ctx.beginPath();
      ctx.ellipse(w * 0.53, w * 0.71, w * 0.38, w * 0.165, 0, 0, Math.PI * 2);
      ctx.fill();
      const gradient = ctx.createLinearGradient(0, 0, w, w);
      gradient.addColorStop(0, "#fff5e9");
      gradient.addColorStop(0.8, papers[i]);
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, w);
      prints[i].map!.needsUpdate = true;
    });
    delete room.userData.preparePhotos;
  };
}
