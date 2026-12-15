<script setup lang="ts">
import GenerationSelect from './GenerationSelect.vue'
import { generations, generationNumber } from '../battle'
import { newBuild, teamLimit, useTeam } from '../composables/useTeam'
import { computed, reactive, ref, watch } from 'vue'
import type { IPokemon } from '../Interfaces/IPokemon'
import { useProfile } from '../useProfile'
import WildHeldItems from './WildHeldItems.vue'
import PokemonBattle from './PokemonBattle.vue'
import PokemonStatCalculator from './PokemonStatCalculator.vue'
import PokemonSummary from './PokemonSummary.vue'

const shiny = defineModel<boolean>('shiny', { required: true })
const emit = defineEmits<{ back: [] }>()

const official = ref(false)
const { pokemon } = defineProps<{ pokemon: IPokemon }>()
const { team, saveMember } = useTeam()
const member = computed(() => team.value.find((m) => m.pokemon.id === pokemon.id))
const generation = ref(member.value?.generation ?? generations.length)
const build = reactive(newBuild(member.value?.build))
const full = computed(() => !member.value && team.value.length >= teamLimit)
function addToTeam() {
  saveMember(pokemon, generation.value < 3 ? generations.length : generation.value, build)
  location.hash = '/team'
}
const {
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
} = useProfile(pokemon, generation)
const entry = ref(0)
watch(generation, () => {
  entry.value = 0
})
const minimum = computed(() => {
  if (!pokemon.past_stats || !pokemon.past_abilities) return generations.length
  return generationNumber(species.value?.generation.name ?? '') || generation.value
})
watch(
  minimum,
  (first) => {
    generation.value = Math.max(first, generation.value)
  },
  { immediate: true },
)
const classic = ref(false)
const pretty = (text: string) => text.replaceAll('-', ' ')
function speciesId(url: string) {
  return url.split('/').filter(Boolean).at(-1)
}
function openSpecies(url: string) {
  window.location.replace('#/pokemon/' + speciesId(url))
}
</script>

<template>
  <div class="profile-toolbar d-flex flex-wrap align-items-center gap-2 mb-4">
    <button class="me-auto" @click="emit('back')">← Pokédex</button>
    <a class="team-link" href="#/team">My Team · {{ team.length }}/{{ teamLimit }}</a>
    <GenerationSelect v-model="generation" :minimum="minimum" />
    <button
      :disabled="generation === 1 && !official"
      :aria-pressed="!(generation === 1 && !official) && shiny"
      @click="shiny = !shiny"
    >
      ✦ Shiny
    </button>
  </div>
  <div class="profile-grid">
    <article class="card portrait">
      <PokemonSummary :pokemon="pokemon" :generation="official ? undefined : generation">
        <button
          v-if="pokemon.sprites.versions"
          class="art-toggle"
          :aria-pressed="official"
          @click="official = !official"
        >
          {{ official ? 'Show game sprite' : 'Show official artwork' }}
        </button>
        <div class="label mt-2">
          {{ species?.genera.find((g) => g.language.name === 'en')?.genus }}
        </div>
      </PokemonSummary>
      <div v-if="pokemon.cries?.latest || pokemon.cries?.legacy" class="cry">
        <div class="d-flex justify-content-between align-items-center mb-2">
          <h3 class="m-0">Cry</h3>
          <label v-if="pokemon.cries.latest && pokemon.cries.legacy"
            ><input type="checkbox" v-model="classic" /> Classic</label
          >
        </div>
        <audio
          controls
          preload="none"
          :aria-label="pokemon.name + ' cry'"
          :src="
            (classic ? pokemon.cries.legacy : pokemon.cries.latest) ??
            pokemon.cries.legacy ??
            undefined
          "
        ></audio>
      </div>
    </article>
    <div class="stack">
      <section class="card panel">
        <div class="panel-heading">
          <h3>Pokédex entry</h3>
          <select v-if="entries.length" v-model="entry" aria-label="Entry game">
            <option v-for="(item, i) in entries" :key="item.version.name" :value="i">
              {{ pretty(item.version.name) }}
            </option>
          </select>
        </div>
        <p v-if="entries[entry]">{{ entries[entry]?.flavor_text.replace(/\s+/g, ' ') }}</p>
        <p v-else-if="!busy">No English entry available.</p>
        <dl>
          <div>
            <dt>Height</dt>
            <dd>{{ pokemon.height / 10 }} m</dd>
          </div>
          <div>
            <dt>Weight</dt>
            <dd>{{ pokemon.weight / 10 }} kg</dd>
          </div>
          <div>
            <dt>Base XP</dt>
            <dd>{{ pokemon.base_experience ?? '—' }}</dd>
          </div>
          <template v-if="species">
            <div>
              <dt>First seen</dt>
              <dd>
                {{ pretty(species.generation.name).replace('generation', 'Gen').toUpperCase() }}
              </dd>
            </div>
            <div>
              <dt>Catch rate</dt>
              <dd>{{ species.capture_rate }} / 255</dd>
            </div>
            <div>
              <dt>Friendship</dt>
              <dd>{{ species.base_happiness ?? '—' }}</dd>
            </div>
            <div>
              <dt>Habitat</dt>
              <dd class="text-capitalize">{{ species.habitat?.name ?? 'Unknown' }}</dd>
            </div>
            <div>
              <dt>Growth</dt>
              <dd class="text-capitalize">{{ pretty(species.growth_rate.name) }}</dd>
            </div>
            <div>
              <dt>Egg groups</dt>
              <dd class="text-capitalize">
                {{ species.egg_groups.map((g) => pretty(g.name)).join(', ') }}
              </dd>
            </div>
          </template>
        </dl>
      </section>
      <section v-if="Object.keys(damage).length" class="card panel">
        <h3>Incoming damage</h3>
        <template v-for="factor in [4, 2, 0.5, 0.25, 0]" :key="factor">
          <div class="matchup" v-if="Object.values(damage).includes(factor)">
            <strong>{{ factor }}×</strong>
            <span
              v-for="type in Object.keys(damage).filter((t) => damage[t] === factor)"
              :key="type"
              class="type text-capitalize"
              :class="type"
              >{{ type }}</span
            >
          </div>
        </template>
        <p class="note">Based on typing alone. Other types deal normal damage.</p>
      </section>
    </div>
    <PokemonBattle
      :pokemon="pokemon"
      :abilities="abilities"
      :generation="generation"
      :busy="busy"
    />
  </div>
  <p v-if="busy" role="status" class="mt-4">Loading Pokédex data…</p>
  <p v-if="failed" role="alert" class="mt-4">
    Some data is unavailable. <button @click="load">Retry</button>
  </p>
  <PokemonStatCalculator :pokemon="pokemon" :generation="generation" :build="build">
    <button class="team-action ms-auto" :disabled="full" @click="addToTeam">
      {{ full ? 'Team full' : member ? 'Update team' : 'Add to team'
      }}{{ generation < 3 && !full ? ' (Gen IX)' : '' }}
    </button>
  </PokemonStatCalculator>
  <WildHeldItems v-if="pokemon.held_items" :items="pokemon.held_items" :generation="generation" />
  <section v-if="stages.length" class="card panel mt-4">
    <h3>Evolution family</h3>
    <div class="family">
      <div v-for="(stage, i) in stages" :key="i">
        <span class="label">Stage {{ i + 1 }}</span>
        <button
          v-for="{ species: member } in stage"
          :key="member.url"
          :disabled="member.name === (pokemon.species?.name ?? pokemon.name)"
          @click="openSpecies(member.url)"
        >
          {{ pretty(member.name) }}
        </button>
      </div>
    </div>
  </section>
  <section v-if="versions.length" class="card panel mt-4">
    <div class="panel-heading">
      <h3>Level-up moves</h3>
      <select v-model="version" aria-label="Move list game">
        <option v-for="game in versions" :value="game" :key="game">{{ pretty(game) }}</option>
      </select>
    </div>
    <ul class="moves">
      <li v-for="move in learnset" :key="move.name + move.level">
        <span class="label">{{ move.level ? 'Lv. ' + move.level : 'Evo.' }}</span>{{
          pretty(move.name)
        }}
      </li>
    </ul>
  </section>
</template>
