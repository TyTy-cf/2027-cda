import type {IGeneration} from "@/interfaces/IGeneration.ts";

export interface IType {
  id: number;
  name: string;
  generation: IGeneration;
}
