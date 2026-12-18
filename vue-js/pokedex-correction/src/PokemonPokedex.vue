<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import type { IPokedex } from '@/interfaces/IPokedex'
import type { IResource } from '@/interfaces/IResource'
import type { IPokemon } from '@/interfaces/IPokemon'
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
  emits: {
    'selected-pokemon-details': (pokemonId: number) => {
      return pokemonId > 0
    },
  },
  data() {
    return {
      species: [] as IResource[],
      loading: true,
      error: '',
      searchTerm: '',
      pokemonTeam: [] as IPokemon[],
      showTeam: false,
    }
  },
  created() {
    this.pokemonTeam = this.getStoredTeam()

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
  watch: {
    pokemonTeam: {
      handler(newTeam: IPokemon[]) {
        localStorage.setItem('pokemonTeam', JSON.stringify(newTeam))
      },
      deep: true,
    },
  },
  computed: {
    displayedSpecies(): IResource[] {
      if (this.showTeam) {
        return this.pokemonTeam.map((pokemon) => pokemon.species)
      }

      return this.filterSpecies(this.searchTerm)
    },
  },
  methods: {
    filterSpecies(searchTerm: string) {
      const term = searchTerm.toLowerCase()
      return this.species.filter((s) => s.name.toLowerCase().includes(term))
    },
    togglePokemon(pokemon: IPokemon) {
      const isCaptured = this.pokemonTeam.some((p) => p.id === pokemon.id)

      if (isCaptured) {
        this.pokemonTeam = this.pokemonTeam.filter((p) => p.id !== pokemon.id)
      } else {
        this.pokemonTeam.push(pokemon)
      }
    },
    isInTeam(species: IResource): boolean {
      return this.pokemonTeam.some((pokemon) => pokemon.species.url === species.url)
    },
    getStoredTeam(): IPokemon[] {
      try {
        return JSON.parse(localStorage.getItem('pokemonTeam') ?? '[]')
      } catch {
        return []
      }
    },
  },
})
</script>

<template>
  <div>
    <p>{{ displayedSpecies.length }} pokemon</p>
    <div v-if="loading" class="loader" role="status">
      <span class="visually-hidden">Chargement des Pokémon…</span>
      <img class="capture-ball" src="./assets/capture-ball.svg" width="88" height="88" alt="" />
    </div>
    <p v-else-if="error" role="alert">{{ error }}</p>
    <div v-else class="row">
      <form class="mb-3" role="search">
        <input
          id="search"
          type="text"
          class="form-control"
          v-model="searchTerm"
          placeholder="Nom ou numéro du Pokémon"
        />
      </form>
      <button
        v-if="pokemonTeam.length > 0"
        type="button"
        class="btn btn-success mb-3"
        @click="showTeam = !showTeam"
      >
        {{ showTeam ? 'Voir le Pokédex' : `Voir mon équipe (${pokemonTeam.length})` }}
      </button>
      <div
        v-for="singleSpecies in displayedSpecies"
        :key="singleSpecies.url"
        class="col-12 col-lg-2 mb-3"
      >
        <PokemonCard
          :species="singleSpecies"
          @toggle-pokemon="togglePokemon"
          @selected-pokemon-details="$emit('selected-pokemon-details', $event)"
          :is-selected="isInTeam(singleSpecies)"
        />
      </div>
    </div>
  </div>
</template>
