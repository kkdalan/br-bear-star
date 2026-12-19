import type { Supplies, Supply } from "./supplies";
import type { Vitals } from "../characters/vitals";
import type { Wearable } from "./gear";
import type { wardrobe } from "./wardrobe";
import type { Group } from "three";
import type { CharacterSpec } from "../characters/friends";
import type { GameClock } from "../environment/clock";
import type { SnackKind } from "../food/menu";

export type Category =
  | "food"
  | "accessory"
  | "tool"
  | "clothing"
  | "collectible";
export interface ItemContext {
  vitals: Vitals;
  supplies: Supplies;
  wardrobe: ReturnType<typeof wardrobe>;
  switchAge: (grown: boolean) => void;
  openDoor: () => void;
  owner: CharacterSpec;
  clock: GameClock;
  airborne: boolean;
  offerSnack: (kind: SnackKind) => void;
}
export interface ItemPreview {
  root: Group;
  shadow?: number;
  yaw?: number;
  bob?: number;
  tick?: (time: number) => void;
  dispose?: () => void;
}
export interface ItemAction {
  label: string;
  use?: () => void;
  // Resume the world before starting a character action.
  inWorld?: boolean;
}
export interface BagItem {
  readonly id: string;
  readonly category: Category;
  readonly name: string;
  readonly subtitle: string;
  readonly description?: string;
  readonly supply?: Supply;
  readonly restores?: "hp" | "mp" | "sp";
  readonly wear?: Wearable;
  readonly icon:
    | { svg: string }
    | { snack: SnackKind }
    | { model: () => Group };
  preview(clock: GameClock): ItemPreview;
  action(context: ItemContext): ItemAction;
  // Optional readout in the profile, e.g. a digital clock.
  readout?(clock: GameClock): string;
}
