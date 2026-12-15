import type { INamedResource as Resource } from './INamedResource'

export interface ISpecies {
  genera: { language: Resource; genus: string }[]
  flavor_text_entries: { language: Resource; version: Resource; flavor_text: string }[]
  generation: Resource
  habitat: Resource | null
  growth_rate: Resource
  capture_rate: number
  base_happiness: number | null
  egg_groups: Resource[]
  evolution_chain: { url: string } | null
}
export interface IAbilityInfo {
  generation: Resource
  effect_entries: { language: Resource; short_effect: string }[]
  flavor_text_entries: { language: Resource; version_group: Resource; flavor_text: string }[]
}
export interface IRelations {
  double_damage_from: Resource[]
  half_damage_from: Resource[]
  no_damage_from: Resource[]
}
export interface IEvolution {
  species: Resource
  evolves_to: IEvolution[]
}
export interface IMove {
  move: Resource
  version_group_details: {
    level_learned_at: number
    version_group: Resource
    move_learn_method: Resource
  }[]
}
