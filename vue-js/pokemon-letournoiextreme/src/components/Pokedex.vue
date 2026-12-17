<script lang="ts">

import {defineComponent} from "vue";
import {capitalize} from "@/services/utils.ts";
import PokemonCard from "@/components/PokemonCard.vue";
import type {IPokedex} from "@/interfaces/IPokedex.ts";

export default defineComponent({
  name: 'Pokedex',
  components: {PokemonCard},
  methods: {
    capitalize
  },
  data() {
    return {
      pokedex: null as IPokedex | null,
    }
  },
  props: {
    url: {
      type: String,
      required: true
    },
    searchQuery: {
      type: String,
      required: false,
      default: ''
    }
  },  
  created(): void {
    fetch(this.url)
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


  <div class="mt-3">

    <div v-if="pokedex" class="row g-3">
      <div class="col-lg-2 col-md-3 col-12"
           v-for="p in pokedex.pokemon_entries.filter(pokemon => pokemon.pokemon_species.name.toLowerCase().includes(searchQuery.toLowerCase()))"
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
input.form-control {
  margin-bottom: 1rem;
  margin-top: 1rem;
}
</style>
