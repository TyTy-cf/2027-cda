<script lang="ts">
import { defineComponent } from 'vue'
import type { IPagination } from '@/interfaces/IPagination'
import type { IPokedex } from '@/interfaces/IPokedex'
import type { IResource } from '@/interfaces/IResource'
import { fetchData } from '@/utils/fetchData'
import PokemonCard from './PokemonCard.vue'

export default defineComponent({
  name: 'PokemonPokedex',
  components: { PokemonCard },
  data() {
    return {
      page: null as IPagination | null,
      species: [] as IResource[],
      loading: true,
      error: '',
      selectedPokedex: 0,
    }
  },
  created() {
    fetchData<IPagination>('https://pokeapi.co/api/v2/pokedex')
      .then((page) => {
        this.page = page
        return this.fetchPokedex()
      })
      .catch((error) => {
        this.error = 'Impossible de charger la liste des Pokédex.'
        this.loading = false
        console.error(error)
      })
  },
  watch: {
    selectedPokedex: 'fetchPokedex',
  },
  methods: {
    fetchPokedex() {
      const index = this.selectedPokedex
      this.loading = true
      this.error = ''
      this.species = []

      const selected = this.page?.results[index]

      if (!selected) {
        this.error = 'Pokédex introuvable.'
        this.loading = false
        return
      }

      return fetchData<IPokedex>(selected.url)
        .then((pokedex) => {
          if (index === this.selectedPokedex) {
            this.species = pokedex.pokemon_entries.map((entry) => entry.pokemon_species)
          }
        })
        .catch((error) => {
          if (index === this.selectedPokedex) {
            this.error = 'Impossible de charger le Pokédex.'
          }
          console.error(error)
        })
        .finally(() => {
          if (index === this.selectedPokedex) {
            this.loading = false
          }
        })
    },
  },
})
</script>

<template>
  <div>
    <h1>Pokédex : {{ page?.results[selectedPokedex]?.name || 'Inconnu' }}</h1>
    <select v-model="selectedPokedex">
      <option v-for="(pokedex, index) in page?.results" :key="pokedex.name" :value="index">
        {{ pokedex.name }}
      </option>
    </select>
    <div v-if="loading" class="loader" role="status">
      <span class="visually-hidden">Chargement des Pokémon…</span>
      <img class="capture-ball" src="./assets/capture-ball.svg" width="88" height="88" alt="" />
    </div>
    <p v-else-if="error" role="alert">{{ error }}</p>
    <div v-else class="row">
      <div v-for="s in species" :key="s.url" class="col-12 col-lg-2 mb-3">
        <PokemonCard :species="s" />
      </div>
    </div>
  </div>
</template>

<style scoped src="./style/loader.css"></style>
