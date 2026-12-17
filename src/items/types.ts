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
  dispose?: () => void;
}
export interface BagItem {
  readonly id: string;
  readonly category: Category;
  readonly name: string;
  readonly subtitle: string;
  readonly description?: string;
  readonly icon: { svg: string } | { snack: SnackKind };
  preview(clock: GameClock): ItemPreview;
  action(context: ItemContext): { label: string; use?: () => void };
  // Optional readout in the profile, e.g. a digital clock.
  readout?(clock: GameClock): string;
}
