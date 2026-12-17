import { bear } from "./bear";
import { kitten } from "./kitten";
import { puppy } from "./puppy";
import type { CharacterSpec } from "./friends";

// Display and shortcut order only. IDs remain stable when this list is reordered.
export function createRoster(specs: readonly CharacterSpec[]) {
  const ids = specs.map((spec) => spec.id);
  if (
    !ids.length ||
    ids.some((id) => !id.trim()) ||
    new Set(ids).size !== ids.length
  )
    throw new Error("角色 ID 必須唯一且不可空白");
  return Object.freeze([...specs]);
}
export const cast = createRoster([bear, kitten, puppy]);
