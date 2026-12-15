<script setup lang="ts">
import type { IPokemon } from '../Interfaces/IPokemon'
import PokemonProfile from './PokemonProfile.vue'
defineProps<{ pokemon: IPokemon | null | undefined }>()
const shiny = defineModel<boolean>('shiny', { required: true })
const emit = defineEmits<{ back: []; retry: [] }>()
</script>
<template>
  <section class="pokemon-details mx-auto">
    <div class="d-flex justify-content-between mb-4">
      <button @click="emit('back')">← Pokédex</button>
      <button :aria-pressed="shiny" @click="shiny = !shiny">✦ Shiny</button>
    </div>
    <p v-if="pokemon === undefined" role="status">Loading Pokémon…</p>
    <div v-else-if="!pokemon" role="alert">
      Could not load this Pokémon. <button @click="emit('retry')">Retry</button>
    </div>
    <PokemonProfile v-else :key="pokemon.id" :pokemon="pokemon" />
  </section>
</template>
