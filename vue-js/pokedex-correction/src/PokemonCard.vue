<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import type { IPokemon } from '@/interfaces/IPokemon'

export default defineComponent({
  name: 'PokemonCard',
  props: {
    pokemon: {
      type: Object as PropType<IPokemon>,
      required: true,
    },
  },
  data() {
    return { isHovered: false }
  },
  computed: {
    pokemonImageDefault(): string | undefined {
      return (
        this.pokemon.sprites.other['official-artwork'].front_default ??
        this.pokemon.sprites.front_default ??
        undefined
      )
    },
    pokemonImageShiny(): string | undefined {
      return (
        this.pokemon.sprites.other['official-artwork'].front_shiny ??
        this.pokemon.sprites.front_shiny ??
        this.pokemonImageDefault
      )
    },
  },
})
</script>

<template>
  <article class="card h-100 text-center shadow-sm">
    <img
      :src="isHovered ? pokemonImageShiny : pokemonImageDefault"
      :alt="pokemon.name"
      class="card-img-top img-fluid p-3"
      @mouseenter="isHovered = true"
      @mouseleave="isHovered = false"
      loading="lazy"
    />
    <div class="card-body pt-0">
      <small class="text-body-secondary">#{{ pokemon.id.toString().padStart(3, '0') }}</small>
      <h2 class="h5 mb-0 text-capitalize">{{ pokemon.name }}</h2>
    </div>
  </article>
</template>
