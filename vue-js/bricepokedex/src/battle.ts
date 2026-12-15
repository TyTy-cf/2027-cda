import type { IPokemon } from './Interfaces/IPokemon'
import type { IAbilityInfo } from './Interfaces/IProfile'

export const generations = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX']
export function generationNumber(name: string) {
  return generations.indexOf(name.replace('generation-', '').toUpperCase()) + 1
}

// Each historical record contains changed fields through its last applicable generation.
function historyFor<T extends { generation: { name: string } }>(records: T[] = [], gen: number) {
  return records
    .filter((r) => generationNumber(r.generation.name) >= gen)
    .sort((a, b) => generationNumber(b.generation.name) - generationNumber(a.generation.name))
}

export function battleData(pokemon: IPokemon, gen: number) {
  const stats = new Map(pokemon.stats.map((row) => [row.stat.name, row.base_stat]))
  for (const record of historyFor(pokemon.past_stats, gen)) {
    for (const row of record.stats) stats.set(row.stat.name, row.base_stat)
  }
  if (gen === 1) {
    stats.delete('special-attack')
    stats.delete('special-defense')
    const speed = stats.get('speed')
    stats.delete('speed')
    if (speed !== undefined) stats.set('speed', speed)
  }
  const slots = new Map(pokemon.abilities.map((row) => [row.slot, row]))
  for (const record of historyFor(pokemon.past_abilities, gen)) {
    for (const row of record.abilities) {
      if (row.ability) slots.set(row.slot, { ...row, ability: row.ability })
      else slots.delete(row.slot)
    }
  }
  return {
    stats: Array.from(stats, ([name, value]) => ({ name, value })),
    abilities: [...slots.values()]
      .filter((row) => gen >= 3 && (!row.is_hidden || gen >= 5))
      .sort((a, b) => a.slot - b.slot),
  }
}

export const games: Record<number, string[]> = {
  1: ['red-blue', 'yellow', 'red-green-japan', 'blue-japan'],
  2: ['crystal', 'gold-silver'],
  3: ['emerald', 'ruby-sapphire', 'firered-leafgreen', 'colosseum', 'xd'],
  4: ['platinum', 'diamond-pearl', 'heartgold-soulsilver'],
  5: ['black-2-white-2', 'black-white'],
  6: ['omega-ruby-alpha-sapphire', 'x-y'],
  7: ['ultra-sun-ultra-moon', 'sun-moon', 'lets-go-pikachu-lets-go-eevee'],
  8: ['sword-shield', 'brilliant-diamond-shining-pearl', 'legends-arceus'],
  9: ['scarlet-violet', 'legends-za'],
}
export function description(data: IAbilityInfo | undefined, gen: number) {
  if (!data) return ''
  const english = data.flavor_text_entries.filter((e) => e.language.name === 'en')
  for (const game of games[gen] ?? []) {
    const entry = english.find((e) => e.version_group.name === game)
    if (entry) return entry.flavor_text.replace(/\s+/g, ' ')
  }
  return gen === generations.length
    ? data.effect_entries.find((e) => e.language.name === 'en')?.short_effect
    : ''
}

export function statRange(name: string, base: number, level: number) {
  if (name === 'hp' && base === 1) return '1'
  function value(max: boolean) {
    const scaled = Math.floor(((2 * base + (max ? 31 + 63 : 0)) * level) / 100)
    if (name === 'hp') return scaled + level + 10
    return Math.floor(((scaled + 5) * (max ? 11 : 9)) / 10)
  }
  return value(false) + '–' + value(true)
}
