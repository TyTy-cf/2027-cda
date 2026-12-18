<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import type { IResource } from '@/interfaces/IResource'
import type { IPokemon } from '@/interfaces/IPokemon'
import type { IPokemonSpecies } from '@/interfaces/IPokemonSpecies'
import { fetchData } from '@/utils/fetchData'

export default defineComponent({
  name: 'PokemonCard',
  emits: {
    'toggle-pokemon': (pokemon: IPokemon) => {
      return pokemon != null
    },
    'selected-pokemon-details': (pokemonId: number) => {
      return pokemonId > 0
    },
  },
  props: {
    species: {
      type: Object as PropType<IResource>,
      required: true,
    },
    isSelected: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      isHovered: false,
      pokemon: null as IPokemon | null,
      error: '',
    }
  },
  created() {
    fetchData<IPokemonSpecies>(this.species.url)
      .then((species) => {
        const variety = species.varieties.find((v) => v.is_default)
        if (!variety) throw new Error('Variété introuvable.')

        return fetchData<IPokemon>(variety.pokemon.url)
      })
      .then((pokemon) => {
        this.pokemon = pokemon
      })
      .catch((error) => {
        this.error = 'Impossible de charger le Pokédex.'
        console.error(error)
      })
  },
  computed: {
    pokemonImageDefault(): string | undefined {
      return (
        this.pokemon?.sprites.other['official-artwork'].front_default ??
        this.pokemon?.sprites.front_default ??
        undefined
      )
    },
    pokemonImageShiny(): string | undefined {
      return (
        this.pokemon?.sprites.other['official-artwork'].front_shiny ??
        this.pokemon?.sprites.front_shiny ??
        this.pokemonImageDefault
      )
    },
  },
  methods: {
    toggleSelected() {
      if (!this.pokemon) return

      this.$emit('toggle-pokemon', this.pokemon)
    },
    selectedPokemonForDetails(pokemonId: number) {
      this.$emit('selected-pokemon-details', pokemonId)
    },
  },
})
</script>

<template>
  <article
    class="card h-100 text-center shadow-sm pokemon-card"
    :class="{ 'captured-pokemon': isSelected }"
  >
    <button
      type="button"
      class="btn p-0 w-100 position-relative"
      :disabled="!pokemon"
      :aria-pressed="isSelected"
      @click="toggleSelected"
    >
      <img
        v-if="isSelected"
        src="./assets/capture-ball.svg"
        alt="Pokémon capturé"
        width="32"
        height="32"
        class="position-absolute top-0 start-100 translate-middle pe-none"
      />
      <p v-if="error" role="alert">{{ error }}</p>
      <p v-else-if="!pokemon">Chargement de {{ species.name }}…</p>
      <template v-else>
        <img
          :src="isHovered ? pokemonImageShiny : pokemonImageDefault"
          :alt="pokemon.name"
          class="card-img-top img-fluid p-3"
          @mouseenter="isHovered = true"
          @mouseleave="isHovered = false"
          loading="lazy"
        />
      </template>
    </button>
    <div v-if="pokemon" class="card-body pt-0">
      <small class="text-body-secondary">#{{ pokemon.id.toString().padStart(3, '0') }}</small>
      <button
        type="button"
        class="btn btn-link p-0 text-decoration-none text-reset"
        @click="selectedPokemonForDetails(pokemon.id)"
      >
        <span class="d-block h5 mb-0 text-capitalize text-clamp fw-bold">{{ pokemon.name }}</span>
      </button>
    </div>
  </article>
</template>
