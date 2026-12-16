import type {IResource} from "@/interfaces/IResource.ts";

export interface IPagination {
  count: number;
  next: string|null;
  previous: string|null;
  results: Array<IResource>;
}
