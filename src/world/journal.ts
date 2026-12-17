import { Exploration } from "./exploration";
import { surface, realms } from "./regions";
import type { Layer } from "./regions/types";

export const layers: Layer[] = ["surface", "underwater", "sky", "stars"];
export function savedLayer(id: unknown): Layer {
  return layers.find((layer) => layer === id) ?? "surface";
}
type Ink = { radius: number; progress: number[] };
export type OtherPages = Partial<Record<Layer, Ink>>;
export class Journal {
  readonly books = {
    surface: new Exploration(surface),
    underwater: new Exploration(realms.underwater),
    sky: new Exploration(realms.sky),
    stars: new Exploration(realms.stars),
  };
  get pages() {
    return layers.flatMap((id) => Array.from(this.books[id].pages));
  }
  get otherPages() {
    const pages: OtherPages = {};
    for (const id of layers) {
      const book = this.books[id];
      if (id !== "surface" && book.revision)
        pages[id] = { radius: book.gridRadius, progress: book.progress };
    }
    return pages;
  }
  restore(explored?: number[], gridRadius?: number, otherPages?: OtherPages) {
    this.books.surface.restore(explored, gridRadius);
    for (const id of layers) {
      const data = otherPages?.[id];
      if (id !== "surface" && data)
        this.books[id].restore(data.progress, data.radius);
    }
  }
}
