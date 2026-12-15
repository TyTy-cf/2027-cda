export interface NamedAPIResource {
  name: string;
  url: string;
}

export interface NamedAPIResourceList {
  count: number;
  next: string | null;
  previous: string | null;
  results: NamedAPIResource[];
}

export interface PokemonStat {
  base_stat: number;
  effort: number;
  stat: NamedAPIResource;
}

export interface PokemonTypeSlot {
  slot: number;
  type: NamedAPIResource;
}

export interface PokemonOfficialArtwork {
  front_default: string | null;
  front_shiny: string | null;
}

export interface PokemonOtherSprites {
  'official-artwork': PokemonOfficialArtwork;
}

export interface PokemonSprites {
  front_default: string | null;
  front_shiny: string | null;
  other: PokemonOtherSprites;
}

export interface PokemonDetail {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: PokemonSprites;
  types: PokemonTypeSlot[];
  stats: PokemonStat[];
}

export interface PokedexEntry {
  entry_number: number;
  pokemon_species: NamedAPIResource;
}

export interface PokedexDetail {
  id: number;
  name: string;
  is_main_series: boolean;
  region: NamedAPIResource | null;
  pokemon_entries: PokedexEntry[];
}
