import type {IResource} from "@/interfaces/IResource.ts";

export interface IStats {
  base_stats: number;
  effort: number;
  stat: IResource;
}
