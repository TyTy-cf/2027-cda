<script lang="ts">

import {defineComponent} from "vue";
import type { IPokemon } from "./interfaces/IPokemon";
import {capitalize} from "/home/drosalys/Bureau/CDA/uml/cours/2027-cda/vue-js/poukidex/src/service/utils.ts";

export default defineComponent({
  name: 'HomeView',
  methods: {
    capitalize
  },
  // => Nom du composant
  data() { // => propriétés réactives, elles représentent l'état initial, utilisable dans le <template>
    return {
      pokemons: [] as IPokemon[],
    }
  },
  created(): void { // => Lifecycle, avant que le DOM ne soit chargé !
    for(let i = 1; i <= 151; i++) {
      fetch(`https://pokeapi.co/api/v2/pokemon/${i}/`)
        .then((response: Response) => {
          if (response.ok) {
            return response.json();
          }
        })
        .then((pokemon: IPokemon) => {
          if (pokemon.id) {
            this.pokemons.push(pokemon);
          }
        });
    }
  },
  computed: { // Recalcul de valeurs
    loading(): boolean {
      return this.pokemons.length !== 151;
    },
  }
});

</script>

<template>

  <h1>Pokédex Gen 1</h1>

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
           v-for="p in pokemons"
           :key="p.id"
      >
        <img class="img-fluid"
             :src="p.sprites.other['official-artwork'].front_default"
        />
        <p class="text-center">
          {{ capitalize(p.name) }}
        </p>
      </div>
    </div>
  </div>

</template>

<style scoped>

</style>
