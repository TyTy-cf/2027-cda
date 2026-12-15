import type { INamedResource } from './INamedResource'
export interface IHeldItem {
  item: INamedResource
  version_details: { rarity: number; version: INamedResource }[]
}
export interface IItem {
  effect_entries: { language: INamedResource; short_effect: string }[]
  flavor_text_entries: { language: INamedResource; version_group: INamedResource; text: string }[]
}
