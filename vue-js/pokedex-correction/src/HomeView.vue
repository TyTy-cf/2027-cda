<script lang="ts">
import { defineComponent } from 'vue'
import type { IPagination } from '@/interfaces/IPagination'
import { fetchData } from '@/utils/fetchData'
import PokemonPokedex from './PokemonPokedex.vue'
import type { IResource } from '@/interfaces/IResource'
import PokemonDetails from './PokemonDetails.vue'

export default defineComponent({
  name: 'HomeView',
  components: { PokemonPokedex, PokemonDetails },
  emits: {
    'selected-pokemon-details': (pokemonId: number) => {
      return pokemonId > 0
    },
  },
  data() {
    return {
      page: null as IPagination | null,
      selectedPokedex: 1,
      error: '',
      selectedPokemonId: null as number | null,
    }
  },
  created() {
    fetchData<IPagination>('https://pokeapi.co/api/v2/pokedex?offset=0&limit=35')
      .then((page) => {
        this.page = page
      })
      .catch((error) => {
        this.error = 'Impossible de charger la liste des Pokédex.'
        console.error(error)
      })
  },
  computed: {
    currentPokedex(): IResource | undefined {
      return this.page?.results[this.selectedPokedex]
    },
  },
  methods: {
    handleSelectedPokemonDetails(pokemonId: number) {
      this.selectedPokemonId = pokemonId
      this.$emit('selected-pokemon-details', pokemonId)
    },
  },
})
</script>

<template>
  <div>
    <p v-if="error">{{ error }}</p>

    <template v-else-if="page">
      <div class="d-flex justify-content-start align-items-center mb-3 fs-2 fw-bold">
        <h1>Pokédex</h1>

        <select v-model="selectedPokedex" class="form-select ms-3">
          <option v-for="(pokedex, index) in page.results" :key="pokedex.name" :value="index">
            {{ pokedex.name }}
          </option>
        </select>
      </div>
      <PokemonDetails
        v-if="selectedPokemonId"
        :pokemon-id="selectedPokemonId"
        @close-details="selectedPokemonId = null"
      />
      <PokemonPokedex
        v-else-if="currentPokedex"
        :key="selectedPokedex"
        :pokedex="currentPokedex"
        @selected-pokemon-details="handleSelectedPokemonDetails"
      />
    </template>
    <p v-else>Chargement…</p>
  </div>
</template>

<style scoped src="./style/index.css"></style>
