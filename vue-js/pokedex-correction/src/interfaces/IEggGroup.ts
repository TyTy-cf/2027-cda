import type { IResource } from './IResource';
import type {IApi} from "@/interfaces/IApi.ts";

export interface IEggGroup extends IApi {
pokemon_species : IResource[];
}
