import type {IResource} from "@/interfaces/IResource.ts";

export interface IPage {
  count: number;
  next: string|null
  previous: string|null;
  results: Array<IResource>;
}
