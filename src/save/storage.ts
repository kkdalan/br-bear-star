// Keep prior saves intact. Only look up the old key if the new one is absent.
// Each caller already handles unavailable browser storage and malformed values.
type Entry =
  | "island.v2"
  | "keyboard"
  | "preferences"
  | "mapleAlbum"
  | "hud"
  | "audio";
const namespace = "BrBearStar.";

export function readStored(entry: Entry | "island.v1") {
  return (
    localStorage.getItem(namespace + entry) ??
    localStorage.getItem("BrBearCity." + entry)
  );
}

export function writeStored(entry: Entry, value: string) {
  localStorage.setItem(namespace + entry, value);
}
