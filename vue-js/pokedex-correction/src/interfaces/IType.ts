import type {IApi} from "@/interfaces/IApi.ts";

export interface IType extends IApi {
  name: string;
  sprites: {
    'generation-ix': {
      champions: {
        name_icon: string;
        symbol_icon: string;
      }
    }
  }
 }
