<script setup lang="ts">
import type { IPokemon } from '../Interfaces/IPokemon'
import PokemonSummary from './PokemonSummary.vue'
defineProps<{ generation: number; name: string; pokemon: IPokemon | null | undefined }>()
const emit = defineEmits<{ retry: [] }>()
</script>

<template>
  <div v-if="!pokemon" class="card placeholder-card">
    {{ name }}
    <button v-if="pokemon === null" @click="emit('retry')">Retry</button>
    <span v-else class="spinner-border spinner-border-sm"></span>
  </div>
  <a
    v-else
    class="card h-100 text-decoration-none"
    :href="`#/pokemon/${pokemon.id}`"
    :aria-label="pokemon.name"
  >
    <PokemonSummary :generation="generation" :pokemon="pokemon" />
  </a>
</template>
