<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import type { IPokedex } from '@/interfaces/IPokedex'
import type { IResource } from '@/interfaces/IResource'
import { fetchData } from '@/utils/fetchData'
import PokemonCard from './PokemonCard.vue'

export default defineComponent({
  name: 'PokemonPokedex',
  components: { PokemonCard },
  props: {
    pokedex: {
      type: Object as PropType<IResource>,
      required: true,
    },
  },
  data() {
    return {
      species: [] as IResource[],
      loading: true,
      error: '',
    }
  },
  created() {
    fetchData<IPokedex>(this.pokedex.url)
      .then((pokedex) => {
        this.species = pokedex.pokemon_entries.map((entry) => entry.pokemon_species)
      })
      .catch((error) => {
        this.error = 'Impossible de charger le Pokédex.'
        console.error(error)
      })
      .finally(() => {
        this.loading = false
      })
  },
})
</script>

<template>
  <div>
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
