import type {IType} from "@/interfaces/IType.ts";
import type {IResource} from "@/interfaces/IResource.ts";

interface ISprite {
  other: {
    home: {
      front_default?: string;
      front_shiny?: string;
    };
    'official-artwork': {
      front_default?: string;
      front_shiny?: string;
    };
  };
  front_default?: string;
  front_shiny?: string;
}

interface IPokemonStat {
  base_stat: number;
  effort: number;
  stat: IResource;
}

interface IPokemonMove {
  move: IResource;
}

interface IPokemonAbility {
  ability: IResource;
  is_hidden: boolean;
  slot: number;
}

export interface IPokemon {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  is_default: boolean;
  order: number;
  weight: number;
  abilities: IPokemonAbility[];
  moves?: IPokemonMove[];
  species?: IResource;
  sprites: ISprite;
  stats: IPokemonStat[];
  types?: IType[]
}
