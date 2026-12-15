<script lang="ts">

import {defineComponent} from "vue";
import {capitalize} from "@/services/utils.ts";
import PokemonCard from "@/PokemonCard.vue";
import type {IPokedex} from "@/interfaces/IPokedex.ts";

export default defineComponent({
  name: 'HomeView',
  components: {PokemonCard},
  methods: {
    capitalize
  },
  data() {
    return {
      pokedex: null as IPokedex | null,
    }
  },
  created(): void {
    fetch(`https://pokeapi.co/api/v2/pokedex/8/`)
      .then((response: Response) => {
        if (response.ok) {
          return response.json();
        }
      })
      .then((pokedex: IPokedex) => {
        if (pokedex.id) {
          this.pokedex = pokedex;
        }
      });
  }
});

</script>

<template>

  <h1>Pokédex Gen 1</h1>

  <div class="mt-3">

    <div v-if="pokedex" class="row">
      <div class="col-lg-2 col-md-3 col-12"
           v-for="p in pokedex.pokemon_entries"
           :key="p.entry_number">
        <PokemonCard :url="p.pokemon_species.url.replace('-species', '')">
        </PokemonCard>
      </div>
    </div>
    <div v-else>
      <div class="d-flex justify-content-center">
        <div class="spinner-border" role="status">
          <span class="visually-hidden">Chargement...</span>
        </div>
      </div>
    </div>
  </div>

</template>

<style scoped>

</style>
