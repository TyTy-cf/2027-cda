import type {IResource} from "@/interfaces/IResource.ts";

interface IEffectEntry {
  effect: string;
  short_effect: string;
  language: IResource;
}

export interface IAbility {
  id: number;
  name: string;
  generation: IResource;
  effect_entries: IEffectEntry[];
}
