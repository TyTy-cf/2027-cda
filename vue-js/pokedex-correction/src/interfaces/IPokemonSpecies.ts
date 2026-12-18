import type {IResource} from "@/interfaces/IResource.ts";
import type {IApi} from "@/interfaces/IApi.ts";

export interface IPokemonSpecies extends IApi {
  varieties: Array<{
    is_default: boolean;
    pokemon: IResource;
  }>
  egg_groups: IResource[];
}
