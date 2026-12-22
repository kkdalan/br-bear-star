import { MathUtils } from "three";
import type { Point } from "../../world/regions/types";

// Pointer gestures and the controller share one paper-space camera.
export function browse(
  chart: HTMLElement,
  svg: SVGSVGElement,
  pick: (point: Point, element: Element) => void,
  layout: (zoom: number) => void,
  measure: (u: number, v: number, zoom: number) => void,
) {
  const plane = svg.querySelector<SVGGElement>("#paper-view")!;
  const toolbar = document.createElement("div");
  toolbar.className = "paper-tools";
  toolbar.innerHTML = `<button aria-label="縮小地圖" title="縮小">−</button>
 <button aria-label="回到全圖">全圖</button>
 <button aria-label="放大地圖" title="放大">＋</button>
 <button aria-label="回到所在位置" title="回到所在位置"><svg viewBox="0 0 24 24" width="19" height="19" stroke="currentColor" stroke-width="1.85" fill="none" stroke-linecap="round"><circle cx="12" cy="12" r="7.6"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/><circle cx="12" cy="12" r="2" fill="currentColor"/></svg></button>`;
  chart.append(toolbar);
  const [minus, home, plus, locate] = toolbar.querySelectorAll("button");
  const W = 1536,
    H = 1024,
    center: Point = [W / 2, H / 2],
    min = 1,
    max = 16;
  let scale = 1,
    x = 0,
    y = 0,
    anchor: Point = center,
    nearby = 3;
  const aim = svg.querySelector<SVGGElement>("#map-aim")!;
  let drag:
    | { id: number; start: PointerEvent; offset: Point; moved: boolean }
    | undefined;
  function render() {
    // At full-page scale both offsets clamp to zero, keeping the paper edge to edge.
    x = MathUtils.clamp(x, W * (1 - scale), 0);
    y = MathUtils.clamp(y, H * (1 - scale), 0);
    measure((W / 2 - x) / scale, (H / 2 - y) / scale, scale);
    plane.setAttribute(
      "transform",
      "translate(" + x + " " + y + ") scale(" + scale + ")",
    );
    minus.disabled = scale <= min;
    home.disabled = scale === 1;
    plus.disabled = scale >= max;
    svg.style.cursor = drag?.moved
      ? "grabbing"
      : scale > 1
        ? "grab"
        : "pointer";
  }
  function focus(v: number) {
    scale = v;
    x = W / 2 - anchor[0] * scale;
    y = H / 2 - anchor[1] * scale;
    drag = undefined;
    aim.style.display = "none";
    render();
    layout(scale);
  }
  function zoom(v: number, [u, w]: Point) {
    v = MathUtils.clamp(v, min, max);
    if (v === scale) return;
    x = u - ((u - x) * v) / scale;
    y = w - ((w - y) * v) / scale;
    scale = v;
    render();
    layout(scale);
  }
  function point(e: MouseEvent): Point {
    const v = new DOMPoint(e.clientX, e.clientY).matrixTransform(
      svg.getScreenCTM()!.inverse(),
    );
    return [v.x, v.y];
  }
  minus.onclick = () => zoom(scale / 1.55, center);
  home.onclick = () => focus(1);
  plus.onclick = () => (scale <= 1 ? focus(1.55) : zoom(scale * 1.55, center));
  locate.onclick = () => focus(nearby);
  svg.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (drag) return;
      aim.style.display = "none";
      const unit =
        e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? svg.clientHeight : 1;
      if (
        !e.ctrlKey &&
        (e.shiftKey || e.altKey || Math.abs(e.deltaX) > Math.abs(e.deltaY))
      ) {
        const d = (unit * W) / svg.clientWidth;
        x -= (e.deltaX + (e.altKey ? e.deltaY : 0)) * d;
        if (!e.altKey) y -= e.deltaY * d;
        render();
        return;
      }
      const delta = MathUtils.clamp(e.deltaY * unit, -125, 125);
      zoom(scale * Math.exp(-delta * (e.ctrlKey ? 0.012 : 0.0035)), point(e));
    },
    { passive: false },
  );
  // Capture preserves drags off the page, so retain the original landmark
  // and distinguish a tap from a drag even if the pointer comes back.
  svg.onpointerdown = (e) => {
    aim.style.display = "none";
    if (!e.isPrimary || e.button !== 0) {
      drag = undefined;
      return;
    }
    const [u, v] = point(e);
    drag = { id: e.pointerId, start: e, offset: [u - x, v - y], moved: false };
    svg.setPointerCapture(e.pointerId);
  };
  function moved(e: PointerEvent, start: PointerEvent) {
    return Math.hypot(e.clientX - start.clientX, e.clientY - start.clientY) > 6;
  }
  svg.onpointermove = (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    drag.moved ||= moved(e, drag.start);
    if (!drag.moved || scale <= 1) return;
    const [u, v] = point(e);
    x = u - drag.offset[0];
    y = v - drag.offset[1];
    render();
  };
  svg.onpointerup = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const gesture = drag;
    drag = undefined;
    if (gesture.moved || moved(e, gesture.start)) return;
    const [u, v] = point(gesture.start);
    pick([(u - x) / scale, (v - y) / scale], gesture.start.target as Element);
  };
  svg.onlostpointercapture = svg.onpointercancel = () => {
    drag = undefined;
    render();
  };
  function reset(
    position: Point | undefined,
    closeUp: number,
    openNearby: boolean,
  ) {
    anchor = position ?? center;
    nearby = MathUtils.clamp(closeUp, min, max);
    locate.hidden = !position;
    focus(openNearby && position ? nearby : 1);
  }
  function move(
    dt: number,
    horizontal: number,
    vertical: number,
    zoomAxis: number,
  ) {
    if (drag || (!horizontal && !vertical && !zoomAxis)) return;
    aim.style.display = "";
    if (zoomAxis) zoom(scale * Math.exp(-zoomAxis * dt * 1.65), center);
    if (scale <= 1 || (!horizontal && !vertical)) return;
    // Pan at a constant speed on the paper, independent of magnification.
    const travel = dt * H;
    x -= horizontal * travel;
    y -= vertical * travel;
    render();
  }
  function select() {
    if (drag) return;
    const { left, top, width, height } = svg.getBoundingClientRect();
    const element = document.elementFromPoint(
      left + width / 2,
      top + height / 2,
    );
    aim.style.display = "none";
    pick([(center[0] - x) / scale, (center[1] - y) / scale], element ?? svg);
  }
  return { reset, move, select };
}
