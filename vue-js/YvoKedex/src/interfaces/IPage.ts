import type {IResource} from "@/interfaces/IResource.ts";

export interface IPage {
  count: number;
  next: string|null
  previous: string|null;
  result: Array<IResource>;
}
