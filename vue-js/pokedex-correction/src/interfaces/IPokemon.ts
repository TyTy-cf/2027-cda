import type { IResource } from '@/interfaces/IResource.ts'
import type { IApi } from '@/interfaces/IApi.ts'
import type { IStats } from '@/interfaces/IStats.ts'

export interface IPokemon extends IApi {
  base_experience: number
  height: number
  is_default: boolean
  order: number
  weight: number
  species: IResource
  stats: IStats[]
  types: Array<{
    slot: number
    type: IResource
  }>
  abilities: Array<{
    is_hidden: boolean
    slot: number
    ability: IResource
  }>
  sprites: {
    front_default: string | null
    front_shiny: string | null
    other: {
      'official-artwork': {
        front_shiny: string | null
        front_default: string | null
      }
    }
  }
}
