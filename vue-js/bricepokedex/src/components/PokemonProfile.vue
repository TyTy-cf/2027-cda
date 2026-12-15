<script setup lang="ts">
import { ref } from 'vue'
import type { IPokemon } from '../Interfaces/IPokemon'
import { useProfile } from '../useProfile'
import PokemonSummary from './PokemonSummary.vue'

const { pokemon } = defineProps<{ pokemon: IPokemon }>()
const {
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
} = useProfile(pokemon)
const entry = ref(0)
const classic = ref(false)
const statNames: Record<string, string> = {
  hp: 'HP',
  'special-attack': 'Sp. Atk',
  'special-defense': 'Sp. Def',
}
const total = pokemon.stats.reduce((sum, s) => sum + s.base_stat, 0)
const pretty = (text: string) => text.replaceAll('-', ' ')
function speciesId(url: string) {
  return url.split('/').filter(Boolean).at(-1)
}
function openSpecies(url: string) {
  window.location.replace('#/pokemon/' + speciesId(url))
}
</script>

<template>
  <div class="profile-grid">
    <article class="card portrait">
      <PokemonSummary :pokemon="pokemon">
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
      <section class="card panel">
        <h3>Abilities</h3>
        <div
          class="ability"
          v-for="{ ability, is_hidden } in pokemon.abilities"
          :key="ability.name"
        >
          <strong class="text-capitalize">{{ pretty(ability.name) }}</strong>
          <span v-if="is_hidden" class="label ms-2">Hidden</span>
          <p v-if="effects[ability.name]">{{ effects[ability.name] }}</p>
        </div>
      </section>
    </div>
    <div class="stack">
      <section class="card panel">
        <div class="panel-heading">
          <h3>Base stats</h3>
          <span class="label">Total {{ total }}</span>
        </div>
        <div class="stat" v-for="{ stat, base_stat } in pokemon.stats" :key="stat.name">
          <span>{{ statNames[stat.name] ?? stat.name }}</span>
          <div class="track"><div :style="{ width: (base_stat / 255) * 100 + '%' }"></div></div>
          <strong>{{ base_stat }}</strong>
        </div>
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
  </div>
  <p v-if="busy" role="status" class="mt-4">Loading Pokédex data…</p>
  <p v-if="failed" role="alert" class="mt-4">
    Some data is unavailable. <button @click="load">Retry</button>
  </p>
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
        <span class="label">{{ move.level ? 'Lv. ' + move.level : 'Evo.' }}</span
        >{{ pretty(move.name) }}
      </li>
    </ul>
  </section>
</template>
