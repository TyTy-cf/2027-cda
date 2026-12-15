<script lang="ts">

import {defineComponent} from "vue";
import type { IPokemon } from "../interfaces/IPokemon";
import type { IPokedex } from "../interfaces/IPokedex";
import {capitalize} from "@/services/utils.ts";

export default defineComponent({
  name: 'HomeView',
  methods: {
    capitalize
  },
 // => Nom du composant
  data() { // => propriétés réactives, elles représentent l'état initial, utilisable dans le <template>
    return {
      pokedex: null as IPokedex | null,
    }
  },
  created(): void { // => Lifecycle, avant que le DOM ne soit chargé !

      fetch(`https://pokeapi.co/api/v2/pokedex/2`)
        .then((response: Response) => {
          if (response.ok) {
            return response.json();
          }
        })
        .then((pokedex) => {
          if (pokedex.id) {
            this.pokedex = pokedex;
          }
        });
    
  },
  computed: {
    loading(): boolean {
        return this.pokedex?.pokemon_entries.length !== 151;
    }
  }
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


  <div class="mt-3">
    <div v-if="loading">
      <div class="d-flex justify-content-center">
        <div class="spinner-border" role="status">
          <span class="visually-hidden">Chargement...</span>
        </div>
      </div>
    </div>
    <div v-else class="row">
      <div class="col-lg-2 col-md-4 col-6"
           v-for="p in pokedex?.pokemon_entries"
           :key="p.entry_number"
      >
        
        <p class="text-center">
          {{ capitalize(p.pokemon_species.name) }}
        </p>
      </div>
    </div>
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
}
</style>
