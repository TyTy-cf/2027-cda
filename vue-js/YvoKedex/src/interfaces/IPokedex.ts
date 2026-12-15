import type {IPokemon} from "@/interfaces/IPokemon.ts";
import type {IResource} from "@/interfaces/IResource.ts";

interface IPokemonEntries {
  entry_number: number;
  pokemon_species: IResource[];
}

export interface IPokedex {
  id: number;
  name: string;
  pokemon_entries: IPokemonEntries[];
}
