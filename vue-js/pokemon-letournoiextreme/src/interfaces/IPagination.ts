import type {IResource} from "@/interfaces/IResource.ts";

export interface IPagination {
  count: number;
  next: string;
  previous: string;
  result: Array<IResource>;
}
