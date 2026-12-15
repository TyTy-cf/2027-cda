import type {IGeneration} from "@/interfaces/IGeneration.ts";
import type {IResource} from "@/interfaces/IResource.ts";

interface IPokemonType {
  slot: number;
  type: IResource;
}

export interface IMove {
  id: number;
  name: string;
  accuracy: number;
  pp: number;
  power: number;
  generation: IGeneration;
  type: IPokemonType;
}
