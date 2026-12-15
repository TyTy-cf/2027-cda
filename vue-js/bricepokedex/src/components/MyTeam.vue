<script setup lang="ts">
import { ref } from 'vue'
import { teamLimit, useTeam } from '../composables/useTeam'
import PokemonSummary from './PokemonSummary.vue'
import PokemonStatCalculator from './PokemonStatCalculator.vue'
const { team, removeMember, storageError } = useTeam()
const removing = ref<number>()
function confirmRemoval(id: number) {
  removeMember(id)
  removing.value = undefined
}
</script>

<template>
  <section class="pokemon-details team">
    <div class="panel-heading mb-4">
      <div>
        <h2 class="fw-bold">
          My Team <small>{{ team.length }} / {{ teamLimit }}</small>
        </h2>
        <p v-if="storageError" role="alert">
          Browser storage unavailable. Changes may be lost on refresh.
        </p>
        <p v-else class="note">Changes save automatically in this browser.</p>
      </div>
      <a class="team-link" href="#/">← Pokédex</a>
    </div>
    <div v-if="!team.length" class="card panel text-center py-5 align-items-center">
      <h3>Your team is empty</h3>
      <p>Choose a Pokémon, adjust its stats and select Add to team.</p>
      <a class="team-link" href="#/">Choose a Pokémon</a>
    </div>
    <article
      v-for="{ pokemon, generation, build } in team"
      :key="pokemon.id"
      :aria-label="pokemon.name"
      class="card team-row mb-4"
    >
      <div class="team-portrait">
        <a :href="'#/pokemon/' + pokemon.id" class="text-decoration-none text-reset">
          <PokemonSummary :pokemon="pokemon" />
        </a>
        <div
          v-if="removing === pokemon.id"
          class="d-flex flex-wrap justify-content-center gap-2 mb-3"
        >
          <button @click="confirmRemoval(pokemon.id)">Confirm removal</button>
          <button @click="removing = undefined">Cancel</button>
        </div>
        <button v-else class="mb-3" @click="removing = pokemon.id">Remove</button>
      </div>
      <PokemonStatCalculator compact :pokemon="pokemon" :generation="generation" :build="build" />
    </article>
  </section>
</template>
