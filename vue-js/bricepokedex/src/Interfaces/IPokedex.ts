import type { INamedResource } from './INamedResource'

export interface IPokedexEntry {
  entry_number: number
  pokemon_species: INamedResource
}

export interface IPokedex {
  name: string
  pokemon_entries: IPokedexEntry[]
}
