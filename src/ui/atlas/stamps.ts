import artURL from "./vignettes.png";

export const stamps = new Image();
stamps.src = artURL;
export const inkReady = stamps.decode().catch(() => undefined);
