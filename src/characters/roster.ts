import { bear } from "./bear";
import { kitten } from "./kitten";
import { puppy } from "./puppy";
import type { CharacterSpec } from "./friends";

// Display and shortcut order only. IDs remain stable when this list is reordered.
export const cast: readonly CharacterSpec[] = [bear, kitten, puppy];
const ids = cast.map((spec) => spec.id);
if (ids.some((id) => !id) || new Set(ids).size !== ids.length)
  throw new Error("角色 ID 必須唯一且不可空白");
