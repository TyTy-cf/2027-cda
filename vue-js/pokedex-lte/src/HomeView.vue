<script lang="ts">
import {defineComponent} from 'vue'
import {capitalize, fetchUrl} from "@/services/utils.ts";
import type {IPagination} from "@/interfaces/IPagination.ts";
import type {IResource} from "@/interfaces/IResource.ts";
import Pokedex from "@/Pokedex.vue";
import PokeballSpinner from "@/PokeballSpinner.vue";

export default defineComponent({
  name: "HomeView",
  components: {Pokedex, PokeballSpinner},
  methods: {
    capitalize,
  },
  data() {
    return {
      pokedexes: [] as IResource[],
      selectedPokedex: 'https://pokeapi.co/api/v2/pokedex/2/',
      searchTerms: null as string|null,
    }
  },
  created(): void {
    fetchUrl<IPagination>(`https://pokeapi.co/api/v2/pokedex?limit=35`)
      .then((pagination: IPagination) => {
        if (pagination.count) {
          this.pokedexes = pagination.results;
        }
      });
  }
})
</script>

<template>

  <div class="d-flex">
    <div class="d-flex align-items-center">
      <img src="../public/logo-poke.png" alt="Pokédex Logo" class="img-fluid logo">
      <h1>Pokédex</h1>
    </div>
    <div v-if="pokedexes.length > 0" class="d-flex">
      <select class="ms-5 my-auto form-select" v-model="selectedPokedex">
        <option v-for="p in pokedexes" :value="p.url" :key="p.name">
          {{ capitalize(p.name) }}
        </option>
      </select>
      <input class="ms-3 form-control my-auto"
             placeholder="Pokémon..."
             type="search"
             name="pokedex-search"
             v-if="selectedPokedex"
             v-model="searchTerms">
    </div>
  </div>

  <div class="mt-3">
    <Pokedex v-if="selectedPokedex"
             :key="selectedPokedex"
             :url="selectedPokedex"
             :searchTerms="searchTerms ? searchTerms : ''"
    ></Pokedex>
    <div v-else>
      <PokeballSpinner ball="master" size="5rem" fullscreen></PokeballSpinner>
    </div>
  </div>

</template>

<style scoped>

h1 {
  font-size: 4rem;
}

.form-select, .form-control {
  font-size: 1.5rem;
}

.logo {
  height: clamp(4rem, 12vw, 8rem);
  width: auto;
  object-fit: contain;
  flex-shrink: 0;
}

</style>
