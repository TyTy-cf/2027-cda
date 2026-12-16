import type {IResource} from "@/interfaces/IResource.ts";

export interface IStats {
  base_stat: number;
  effort: number;
  stat: IResource;
}
