import { computed, ref, watch, type Ref } from 'vue'
import { battleData } from '../battle'
import type { IPokemon } from '../Interfaces/IPokemon'
import { budget, calculateStat, evLimit, natures, statLabels } from '../utils/statCalculator'

export const presets = {
  'Physical attacker': ['attack', 'speed', 'hp'],
  'Special attacker': ['special-attack', 'speed', 'hp'],
  'Physical tank': ['hp', 'defense', 'special-defense'],
  'Special tank': ['hp', 'special-defense', 'defense'],
} as const

export function useStatCalculator(pokemon: IPokemon, generation: Ref<number>) {
  const level = ref(50)
  const nature = ref('Hardy')
  const selected = computed(() => natures.find((n) => n.name === nature.value))
  const ivs = ref<Record<string, number>>({})
  const evs = ref<Record<string, number>>({})
  const used = computed(() => Object.values(evs.value).reduce((sum, n) => sum + n, 0))
  const cap = computed(() => evLimit(generation.value))
  const baseStats = computed(() => battleData(pokemon, generation.value).stats)
  const rows = computed(() =>
    baseStats.value.map(({ name, value }) => {
      const iv = ivs.value[name] ?? 31
      const ev = evs.value[name] ?? 0
      const modifier = selected.value?.up === name ? 1 : selected.value?.down === name ? -1 : 0
      return {
        name,
        label: statLabels[name] ?? name,
        base: value,
        iv,
        ev,
        modifier,
        maxEv: Math.min(cap.value, budget - used.value + ev),
        final: calculateStat(name, value, level.value, iv, ev, modifier),
      }
    }),
  )
  const yieldText = pokemon.stats
    .filter((s) => s.effort > 0)
    .map((s) => s.effort + ' ' + statLabels[s.stat.name])
    .join(', ')
  watch(cap, (limit) => {
    for (const [name, value] of Object.entries(evs.value)) evs.value[name] = Math.min(value, limit)
  })
  function preset(key: keyof typeof presets) {
    const [first, second, third] = presets[key]
    evs.value = { [first]: 252, [second]: 252, [third]: 4 }
  }
  function reset() {
    level.value = 50
    nature.value = 'Hardy'
    ivs.value = {}
    evs.value = {}
  }
  return { level, nature, ivs, evs, rows, used, cap, yieldText, preset, reset }
}
