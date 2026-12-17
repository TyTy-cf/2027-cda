import type {IResource} from "@/interfaces/IResource.ts";
import type {IApi} from "@/interfaces/IApi.ts";
import type {IPokedexEntry} from "@/interfaces/IPokedexEntry.ts";

export interface IPokedex extends IApi {
  pokemon_entries: IPokedexEntry[];
}
