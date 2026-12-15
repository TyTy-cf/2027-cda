import type { IAbility } from './IAbility'
import type { ISprites } from './ISprites'
import type { IStats } from './IStats'

export interface IPokemon {
  id: number
  name: string
  types: string[]
  base_experience: number
  height: number
  is_default: boolean
  order: number
  weight: number
  abilities: IAbility[]
  sprites: ISprites
  stats: IStats[]
}
