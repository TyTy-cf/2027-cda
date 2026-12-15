import { computed, watch, type Ref, onUnmounted, ref, shallowRef } from 'vue'
import { games } from './battle'
import { api, request } from './catalog'
import type { IPokemon } from './Interfaces/IPokemon'
import type { IAbilityInfo, IEvolution, IRelations, ISpecies } from './Interfaces/IProfile'

export function useProfile(pokemon: IPokemon, generation: Ref<number>) {
  const species = shallowRef<ISpecies>()
  const abilities = shallowRef<Record<string, IAbilityInfo>>({})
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
    const urls = new Set(pokemon.abilities.map(({ ability }) => ability.url))
    for (const history of pokemon.past_abilities ?? []) {
      for (const { ability } of history.abilities) if (ability) urls.add(ability.url)
    }
    const tasks = Array.from(urls, async (url) => {
      const data = await get<IAbilityInfo>(url)
      abilities.value = { ...abilities.value, [url]: data }
    })
    const results = await Promise.allSettled([loadSpecies(), loadTypes(), ...tasks])
    failed.value = results.some((result) => result.status === 'rejected')
    busy.value = false
  }
  load()

  const groups = computed(() => games[generation.value] ?? [])
  const entries = computed(() => {
    const english = species.value?.flavor_text_entries.filter((e) => e.language.name === 'en') ?? []
    return groups.value.flatMap((group) =>
      english.filter((e) => ('-' + group + '-').includes('-' + e.version.name + '-')),
    )
  })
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
  const versions = computed(() => groups.value.filter((game) => moves.has(game)))
  const version = ref<string>()
  watch(
    versions,
    (list) => {
      version.value = list[0]
    },
    { immediate: true },
  )
  const learnset = computed(() =>
    [...(moves.get(version.value ?? '') ?? [])].sort((a, b) => a.level - b.level),
  )
  return {
    species,
    entries,
    abilities,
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
