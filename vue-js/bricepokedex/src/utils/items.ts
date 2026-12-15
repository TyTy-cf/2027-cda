import { itemGroups, evolutionGroups } from '../data/heldItems.ts'

const popular = [
  'choice-band',
  'choice-specs',
  'choice-scarf',
  'leftovers',
  'life-orb',
  'eviolite',
  'focus-sash',
  'assault-vest',
]
const firstGeneration = new Map(
  Object.entries(itemGroups).flatMap(([gen, items]) =>
    items.map((name) => [name, Number(gen)] as const),
  ),
)
const evolves = new Map(
  Object.entries(evolutionGroups).flatMap(([gen, names]) =>
    names.map((name) => [name, Number(gen)] as const),
  ),
)
export const itemNames = [
  ...popular,
  ...[...firstGeneration.keys()].filter((name) => !popular.includes(name)).sort(),
]

export function available(name: string, generation: number) {
  if (generation >= 9 && (name.endsWith('-incense') || name.endsWith('-drive'))) return false
  return (firstGeneration.get(name) ?? Infinity) <= generation
}
export function sprite(name: string) {
  return 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/' + name + '.png'
}
export function itemLabel(name: string) {
  return name
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

const boosts: Record<string, string> = {
  'choice-band': 'attack',
  'choice-specs': 'special-attack',
  'choice-scarf': 'speed',
  'assault-vest': 'special-defense',
}
export function battleStat(
  item: string,
  pokemon: string,
  generation: number,
  stat: string,
  value: number,
) {
  if (!available(item, generation)) return value
  const defense = stat === 'defense' || stat === 'special-defense'
  const special = stat === 'special-attack' || stat === 'special-defense'
  if (boosts[item] === stat) return Math.floor(value * 1.5)
  if (item === 'eviolite' && defense && (evolves.get(pokemon) ?? Infinity) <= generation)
    return Math.floor(value * 1.5)
  if (item === 'soul-dew' && generation < 7 && special && ['latios', 'latias'].includes(pokemon))
    return Math.floor(value * 1.5)
  if (
    item === 'light-ball' &&
    pokemon === 'pikachu' &&
    (stat === 'special-attack' || (generation >= 4 && stat === 'attack'))
  )
    return value * 2
  if (
    item === 'thick-club' &&
    stat === 'attack' &&
    ['cubone', 'marowak', 'marowak-alola'].includes(pokemon)
  )
    return value * 2
  if (
    pokemon === 'clamperl' &&
    ((item === 'deep-sea-tooth' && stat === 'special-attack') ||
      (item === 'deep-sea-scale' && stat === 'special-defense'))
  )
    return value * 2
  if (
    stat === 'speed' &&
    (item === 'iron-ball' ||
      item === 'macho-brace' ||
      [
        'power-weight',
        'power-bracer',
        'power-belt',
        'power-lens',
        'power-band',
        'power-anklet',
      ].includes(item))
  )
    return Math.max(1, Math.floor(value / 2))
  return value
}
