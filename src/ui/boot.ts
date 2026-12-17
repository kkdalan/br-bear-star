// The first paw is in the HTML so it appears while the module graph downloads.
const overlay = document.getElementById("boot")!;
const paws = overlay.querySelectorAll<SVGElement>(".paw-trail svg");
let queued = 1;
let walking = settled(paws[0]);

async function settled(element: Element) {
  await Promise.allSettled(element.getAnimations().map((a) => a.finished));
}

// Let the next task load while the previous paw lands. Fast tasks queue up
// behind the animation, but no paw can start before its work is complete.
function mark(count: number) {
  while (queued < count) {
    const index = queued++;
    walking = walking.then(() => {
      paws[index].classList.add("landed");
      overlay.setAttribute("aria-valuenow", String(index + 1));
      return settled(paws[index]);
    });
  }
}

// Yield a paint before the next synchronous WebGL or model build.
function advance(count: number) {
  mark(count);
  return new Promise<void>((resolve) =>
    requestAnimationFrame(() => setTimeout(resolve, 0)),
  );
}

export const boot = {
  modulesReady: () => advance(2),
  rendererReady: () => advance(3),
  islandReady: () => advance(4),
  // Reserve the same stretch of trail even as the character roster grows.
  friendsReady: (done: number, total: number) =>
    advance(4 + Math.floor(((paws.length - 5) * done) / total)),
  async firstFrameReady(showMenu: () => void) {
    mark(paws.length);
    await walking;
    showMenu();
    await settled(overlay);
    overlay.remove();
  },
};
