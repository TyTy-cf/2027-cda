import type {IResource} from "@/interfaces/IResource.ts";

interface IVariety {
  is_default: boolean;
  pokemon: IResource;
}

export interface IPokemonSpecies {
  id: number;
  name: string;
  order: number;
  capture_rate: number;
  base_happiness: number;
  varieties: IVariety;
}
