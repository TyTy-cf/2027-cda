import type {IResource} from "@/interfaces/IResource.ts";

export interface IPokedexEntry {
  entry_number: number;
  pokemon_species: IResource;
}
