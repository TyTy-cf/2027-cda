<script lang="ts">

import {defineComponent} from 'vue'
import type {IPokemon} from "@/interfaces/IPokemon.ts";
import {capitalize} from "@/services/utils.ts";

export default defineComponent({
  name: "PokemonCard",
  methods: {capitalize},
  props: {
    url: {
      type: String,
      require: true,
    }
  },
  data() {
    return {
      pokemon: null as IPokemon|null,
      isHover: Boolean(false),
    }
  },
  created(): void {
    if (this.url) {
      fetch(this.url)
        .then((response: Response) => {
          if (response.ok) {
            return response.json();
          }
        })
        .then((pokemon: IPokemon) => {
          if (pokemon.id) {
            this.pokemon = pokemon;
          }
        });
    }
  },


})

</script>

<template>

  <div class="pokemon-card" v-if="pokemon" @mouseenter="isHover = true" @mouseleave="isHover = false">
    <img class="img-fluid"
         :src="isHover
           ? pokemon.sprites.other['official-artwork'].front_shiny
           : pokemon.sprites.other['official-artwork'].front_default"
    />
    <p class="text-center">
      {{ capitalize(pokemon.name) }}
    </p>
  </div>
  <div v-else>
    <div class="d-flex justify-content-center">
      <div class="spinner-border" role="status">
        <span class="visually-hidden">Chargement...</span>
      </div>
    </div>
  </div>

</template>

<style scoped>

.pokemon-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  height: 100%;
  padding: 1rem;
  transition: transform 0.3s;
  cursor: pointer;
}

.pokemon-card p {
  margin-bottom: 0;
  overflow-wrap: anywhere;
}

</style>
