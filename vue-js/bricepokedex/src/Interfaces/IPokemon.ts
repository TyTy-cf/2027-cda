import type { IHeldItem } from './IItem'
import type { IMove } from './IProfile'
import type { INamedResource } from './INamedResource'
import type { IAbility } from './IAbility'
import type { ISprites } from './ISprites'
import type { IStats } from './IStats'

export interface IPokemon {
  id: number
  held_items?: IHeldItem[]
  species?: INamedResource
  cries?: { latest: string | null; legacy: string | null }
  moves?: IMove[]
  name: string
  types: string[]
  base_experience: number
  height: number
  is_default: boolean
  order: number
  weight: number
  abilities: IAbility[]
  sprites: ISprites
  past_stats?: { generation: INamedResource; stats: IStats[] }[]
  past_abilities?: {
    generation: INamedResource
    abilities: { slot: number; is_hidden: boolean; ability: INamedResource | null }[]
  }[]
  stats: IStats[]
}
