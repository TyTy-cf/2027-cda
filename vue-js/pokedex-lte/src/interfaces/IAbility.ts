import type {IApi} from "./IApi";

export interface IAbility extends IApi {
    effect_entries: Array<{
    effect: string,
  }>
 }