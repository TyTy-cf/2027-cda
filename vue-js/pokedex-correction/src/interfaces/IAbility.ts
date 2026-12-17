import type {IApi} from "@/interfaces/IApi.ts";

export interface IAbility extends IApi {
  effect_entries: Array<{
    effect: string,
  }>
}
