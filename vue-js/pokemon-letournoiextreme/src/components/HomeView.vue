<script lang="ts">

import {defineComponent} from "vue";
import {fetchUrl} from "@/services/utils.ts";
import type {IResource} from "@/interfaces/IResource.ts";
import type { IPokedex } from "../interfaces/IPokedex.ts";
import Pokedex from "./Pokedex.vue";
import {capitalize} from "@/services/utils.ts";
import type { IPagination } from "@/interfaces/IPagination.ts";

export default defineComponent({
  name: 'HomeView',
  methods: {
    capitalize,
  },
  components: {
    Pokedex
  },
  data() { 
    return {
      pokedexList: [] as IResource[],
      selectedPokedex: null as string | null,
      searchQuery: '' as string,
    }
  },
  created(): void { 

      fetchUrl<IPagination>('https://pokeapi.co/api/v2/pokedex?limit=35')
        .then((pagination: IPagination) => {
          if (pagination.count) {
            this.pokedexList = pagination.results;
          }
        });
    
  },
  
  
});

</script>

<template>
  <header>
    <img alt="pokedex logo du tournoi extrème" class="logo" src="/logo-poke.png" />

  <div class="greetings">
    <h1 class="yellow">Welcome to the Pokedex</h1>
  </div>

  </header>
  <main>

    
    <select v-model="selectedPokedex" class="form-select">
      <option v-for="pokedex in pokedexList" :key="pokedex.name" :value="pokedex.url">
        {{ capitalize(pokedex.name) }}
      </option>
    </select>

    <div v-if="selectedPokedex">
      <input type="text" class="form-control" placeholder="Search Pokémon..." v-model="searchQuery">
    </div>
  

  <Pokedex v-if="selectedPokedex" :key="selectedPokedex" :url="selectedPokedex" :search-query="searchQuery"/> 
  <div v-else>
    <p>Please select a Pokedex from the list.</p>
  </div>
  </main>

  
</template>

<style scoped>

header {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.logo {
  display: block;
  width: min(250px, 70vw);
  height: auto;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }

  input.form-control {
  margin-bottom: 1rem;
  margin-top: 1rem;
}
}

</style>
