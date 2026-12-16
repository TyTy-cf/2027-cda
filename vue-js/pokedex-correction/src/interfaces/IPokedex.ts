import type {IResource} from "@/interfaces/IResource.ts";
import type {IApi} from "@/interfaces/IApi.ts";

export interface IPokedex extends IApi {
  name: string;
  pokemon_entries: Array<{
    entry_number: number;
    pokemon_species: IResource;
  }>;
}
