import { favoriteSnack } from "../food/menu";
import { potions } from "./potions";
import { timeMachine } from "./timeMachine";
import { catStyle, defaultOwner } from "./garments";
import { isJacket } from "./tailoring";
import { gear } from "./gear";
import type { CharacterSpec } from "../characters/friends";
import type { BagItem } from "./types";
import { foodItems } from "./food";

const sharedItems = [...foodItems, ...gear, timeMachine, ...potions];
function shelf(owner: string) {
  return sharedItems.filter(({ id }) => {
    if (isJacket(id)) return owner === "bear" || owner === "dog";
    if (id.startsWith("pup")) return owner === "dog";
    const original = defaultOwner(id);
    if (original) return original === owner;
    if (catStyle(id)) return owner === "cat";
    if (id.startsWith("brWear")) return owner === "bear";
    return true;
  });
}
// Personal items precede the shared shelf. Neither list is modified by the menu.
export function contents(
  owner: CharacterSpec,
  shared: readonly BagItem[] = shelf(owner.id),
) {
  const bag = [...(owner.personalItems ?? []), ...shared];
  const ids = new Set<string>();
  for (const item of bag) {
    if (!item.id.trim() || ids.has(item.id))
      throw new Error(`角色 ${owner.id} 的道具 ID 重複或空白（${item.id}）`);
    ids.add(item.id);
  }
  return bag;
}

export function initialItem(owner: CharacterSpec, bag: BagItem[]) {
  if (owner.personalItems?.length) return 0;
  return Math.max(
    0,
    bag.findIndex(
      ({ icon }) =>
        "snack" in icon && favoriteSnack(icon.snack, owner.snack.favorite),
    ),
  );
}
