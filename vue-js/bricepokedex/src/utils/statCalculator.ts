export const budget = 510
export const statLabels: Record<string, string> = {
  hp: 'HP',
  attack: 'Attack',
  defense: 'Defense',
  'special-attack': 'Sp. Atk',
  'special-defense': 'Sp. Def',
  speed: 'Speed',
}

// Rows raise a stat, columns lower one. The diagonal is neutral.
const axes = ['attack', 'defense', 'special-attack', 'special-defense', 'speed']
const natureTable = [
  ['Hardy', 'Lonely', 'Adamant', 'Naughty', 'Brave'],
  ['Bold', 'Docile', 'Impish', 'Lax', 'Relaxed'],
  ['Modest', 'Mild', 'Bashful', 'Rash', 'Quiet'],
  ['Calm', 'Gentle', 'Careful', 'Quirky', 'Sassy'],
  ['Timid', 'Hasty', 'Jolly', 'Naive', 'Serious'],
]
export const natures = natureTable
  .flatMap((row, i) =>
    row.map((name, j) => ({
      name,
      up: i === j ? undefined : axes[i],
      down: i === j ? undefined : axes[j],
    })),
  )
  .sort((a, b) => a.name.localeCompare(b.name))

export function calculateStat(
  name: string,
  base: number,
  level: number,
  iv: number,
  ev: number,
  modifier: number,
) {
  if (name === 'hp' && base === 1) return 1
  const scaled = Math.floor(((2 * base + iv + Math.floor(ev / 4)) * level) / 100)
  return name === 'hp' ? scaled + level + 10 : Math.floor(((scaled + 5) * (10 + modifier)) / 10)
}

export function statRange(name: string, base: number, level: number) {
  const min = calculateStat(name, base, level, 0, 0, -1)
  const max = calculateStat(name, base, level, 31, 252, 1)
  return min === max ? String(min) : min + '–' + max
}

export function evLimit(generation: number) {
  return generation < 6 ? 255 : 252
}
