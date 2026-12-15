<script setup lang="ts">
import type { IPokemon } from '../Interfaces/IPokemon'
defineProps<{ pokemon: IPokemon }>()
</script>
<template>
  <div class="screen" :class="pokemon.types[0]">
    <span class="number">#{{ String(pokemon.id).padStart(3, '0') }}</span>
    <img
      class="default-sprite"
      :class="{ fallback: !pokemon.sprites.other['official-artwork'].front_shiny }"
      :src="pokemon.sprites.other['official-artwork'].front_default ?? undefined"
      :alt="pokemon.name"
    />
    <img
      v-if="pokemon.sprites.other['official-artwork'].front_shiny"
      class="shiny-sprite"
      :src="pokemon.sprites.other['official-artwork'].front_shiny"
      :alt="`Shiny ${pokemon.name}`"
    />
  </div>
  <div class="text-center p-2 pb-3 text-capitalize">
    <h3 class="mt-1">{{ pokemon.name }}</h3>
    <span v-for="type in pokemon.types" :key="type" class="type" :class="type">{{ type }}</span>
    <slot />
  </div>
</template>
