import { inject, provide, onUnmounted, ref, watch } from 'vue'
import type { IPokemon } from '../Interfaces/IPokemon'

export interface Build {
  level: number
  nature: string
  item: string
  ivs: Record<string, number>
  evs: Record<string, number>
}
interface Member {
  pokemon: IPokemon
  generation: number
  build: Build
}

export const teamLimit = 6
const key = 'bricepokedex.team.v1'
export function newBuild(saved?: Build): Build {
  return {
    level: saved?.level ?? 50,
    nature: saved?.nature ?? 'Hardy',
    item: saved?.item ?? '',
    ivs: { ...saved?.ivs },
    evs: { ...saved?.evs },
  }
}

// A stable key also works when Vite reloads an individual consumer.
const teamKey = 'bricepokedex.team'

function createTeamStore() {
  const storageError = ref(false)
  function loadTeam(): Member[] {
    try {
      const saved = JSON.parse(localStorage.getItem(key) ?? '[]')
      if (Array.isArray(saved))
        return saved
          .filter(
            (m) =>
              m?.pokemon?.id &&
              m.build?.ivs &&
              m.build.evs &&
              m.pokemon.sprites?.other &&
              Array.isArray(m.pokemon.stats),
          )
          .slice(0, teamLimit)
    } catch {
      storageError.value = true
    }
    return []
  }
  const team = ref<Member[]>(loadTeam())
  let syncing = false
  watch(
    team,
    () => {
      if (syncing) return
      try {
        localStorage.setItem(key, JSON.stringify(team.value))
        storageError.value = false
      } catch {
        storageError.value = true
      }
    },
    { deep: true, flush: 'sync' },
  )

  function saveMember(pokemon: IPokemon, generation: number, build: Build) {
    const index = team.value.findIndex((m) => m.pokemon.id === pokemon.id)
    if (index < 0 && team.value.length >= teamLimit) return
    // Save just the profile fields needed for offline stat calculations and artwork.
    const snapshot: IPokemon = {
      id: pokemon.id,
      name: pokemon.name,
      types: pokemon.types,
      stats: pokemon.stats,
      past_stats: pokemon.past_stats,
      abilities: pokemon.abilities,
      sprites: { other: { 'official-artwork': pokemon.sprites.other['official-artwork'] } },
      height: pokemon.height,
      weight: pokemon.weight,
      order: pokemon.order,
      base_experience: pokemon.base_experience,
      is_default: pokemon.is_default,
    }
    const member = { pokemon: snapshot, generation, build: newBuild(build) }
    if (index < 0) team.value.push(member)
    else team.value[index] = member
  }

  function removeMember(id: number) {
    team.value = team.value.filter((m) => m.pokemon.id !== id)
  }

  function syncFromStorage(event: StorageEvent) {
    if (event.storageArea !== localStorage || (event.key !== key && event.key !== null)) return
    const saved = loadTeam()
    if (!storageError.value && JSON.stringify(saved) !== JSON.stringify(team.value)) {
      syncing = true
      try {
        // Keep the build object used by any open stat inputs.
        team.value = saved.map((member) => {
          const current = team.value.find((m) => m.pokemon.id === member.pokemon.id)
          if (!current) return member
          Object.assign(current.build, newBuild(member.build))
          return { ...member, build: current.build }
        })
      } finally {
        syncing = false
      }
    }
  }
  window.addEventListener('storage', syncFromStorage)
  onUnmounted(() => window.removeEventListener('storage', syncFromStorage))
  return { team, storageError, saveMember, removeMember }
}

export function provideTeam() {
  provide(teamKey, createTeamStore())
}

export function useTeam() {
  const store = inject<ReturnType<typeof createTeamStore>>(teamKey)
  if (!store) throw new Error('Missing team provider')
  return store
}
