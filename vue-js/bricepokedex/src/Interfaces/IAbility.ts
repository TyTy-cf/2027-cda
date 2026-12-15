import type { INamedResource } from './INamedResource'

export interface IAbility {
  ability: INamedResource
  is_hidden: boolean
  slot: number
}
