<script lang="ts">
import { defineComponent } from 'vue'
import type { IPagination } from '@/interfaces/IPagination'
import type { IPokemon } from '@/interfaces/IPokemon'
import PokemonCard from './PokemonCard.vue'

export default defineComponent({
  name: 'HomeView',
  components: { PokemonCard },
  data() {
    return {
      page: null as IPagination | null,
      pokemons: [] as IPokemon[],
      loading: Boolean(true),
      error: '',
    }
  },
  async created() {
    try {
      this.page = await this.fetchPokemonPage()

      const detailRequests = this.page.results.map((resource) => {
        return this.fetchPokemonDetails(resource.url)
      })

      this.pokemons = await Promise.all(detailRequests)
    } catch (error) {
      this.error = 'Impossible de charger les Pokémons.'
      console.error(error)
    } finally {
      this.loading = false
    }
  },
  methods: {
    async fetchPokemonPage(): Promise<IPagination> {
      const url = 'https://pokeapi.co/api/v2/pokemon?limit=151'
      const response = await fetch(url)

      if (!response.ok) {
        throw new Error(`${url} returned HTTP ${response.status}`)
      }

      return response.json()
    },

    async fetchPokemonDetails(url: string): Promise<IPokemon> {
      const response = await fetch(url)

      if (!response.ok) {
        throw new Error(`${url} returned HTTP ${response.status}`)
      }

      return response.json()
    },
  },
})
</script>

<template>
  <h1>Pokédex Gen 1</h1>
  <div v-if="loading" class="loader" role="status">
    <span class="visually-hidden">Chargement des Pokémon…</span>
    <img class="capture-ball" src="./assets/capture-ball.svg" width="88" height="88" alt="" />
  </div>
  <p v-else-if="error" role="alert">{{ error }}</p>
  <div v-else class="row">
    <div v-for="pokemon in pokemons" :key="pokemon.id" class="col-12 col-lg-2 mb-3">
      <PokemonCard :pokemon="pokemon" />
    </div>
  </div>
</template>

<style scoped src="./style/loader.css"></style>
