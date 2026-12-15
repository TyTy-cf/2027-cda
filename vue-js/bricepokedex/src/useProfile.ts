import { computed, onUnmounted, ref, shallowRef } from 'vue'
import { api, request } from './catalog'
import type { IPokemon } from './Interfaces/IPokemon'
import type { IAbilityInfo, IEvolution, IRelations, ISpecies } from './Interfaces/IProfile'

export function useProfile(pokemon: IPokemon) {
  const species = shallowRef<ISpecies>()
  const effects = ref<Record<string, string>>({})
  const stages = ref<IEvolution[][]>([])
  const damage = ref<Record<string, number>>({})
  const busy = ref(false)
  const failed = ref(false)
  const controller = new AbortController()
  onUnmounted(() => controller.abort())

  function get<T>(url: string) {
    return request<T>(url, AbortSignal.any([controller.signal, AbortSignal.timeout(12000)]))
  }

  async function loadSpecies() {
    const data = await get<ISpecies>(
      pokemon.species?.url ?? api + 'pokemon-species/' + pokemon.id + '/',
    )
    species.value = data
    if (!data.evolution_chain) return
    const { chain } = await get<{ chain: IEvolution }>(data.evolution_chain.url)
    const groups: IEvolution[][] = []
    let stage = [chain]
    while (stage.length) {
      groups.push(stage)
      stage = stage.flatMap((node) => node.evolves_to)
    }
    stages.value = groups
  }

  async function loadTypes() {
    const types = await Promise.all(
      pokemon.types.map((name) =>
        get<{ damage_relations: IRelations }>(api + 'type/' + name + '/'),
      ),
    )
    const factors: Record<string, number> = {}
    for (const { damage_relations: relations } of types) {
      for (const [key, factor] of [
        ['double_damage_from', 2],
        ['half_damage_from', 0.5],
        ['no_damage_from', 0],
      ] as const) {
        for (const { name } of relations[key]) factors[name] = (factors[name] ?? 1) * factor
      }
    }
    damage.value = factors
  }

  async function load() {
    busy.value = true
    failed.value = false
    const tasks = pokemon.abilities.map(async ({ ability }) => {
      const data = await get<IAbilityInfo>(ability.url)
      effects.value[ability.name] =
        data.effect_entries.find((e) => e.language.name === 'en')?.short_effect ??
        data.flavor_text_entries.filter((e) => e.language.name === 'en').at(-1)?.flavor_text ??
        ''
    })
    const results = await Promise.allSettled([loadSpecies(), loadTypes(), ...tasks])
    failed.value = results.some((result) => result.status === 'rejected')
    busy.value = false
  }
  load()

  const entries = computed(
    () =>
      species.value?.flavor_text_entries
        .filter((e) => e.language.name === 'en')
        .slice()
        .reverse() ?? [],
  )
  const moves = new Map<string, { name: string; level: number }[]>()
  for (const { move, version_group_details } of pokemon.moves ?? []) {
    for (const info of version_group_details) {
      if (info.move_learn_method.name !== 'level-up') continue
      const version = info.version_group.name
      const list = moves.get(version) ?? []
      list.push({ name: move.name, level: info.level_learned_at })
      moves.set(version, list)
    }
  }
  const versions = [...moves.keys()].reverse()
  const version = ref(moves.has('scarlet-violet') ? 'scarlet-violet' : versions[0])
  const learnset = computed(() =>
    [...(moves.get(version.value ?? '') ?? [])].sort((a, b) => a.level - b.level),
  )
  return {
    species,
    entries,
    effects,
    stages,
    damage,
    busy,
    failed,
    load,
    versions,
    version,
    learnset,
  }
}
