<script lang="ts">

import {defineComponent} from 'vue'
import type {IPokemon} from "@/interfaces/IPokemon.ts";
import {capitalize, fetchUrl} from "@/services/utils.ts";
import PokeballSpinner from "@/PokeballSpinner.vue";

export default defineComponent({
  name: "PokemonCard",
  components: {PokeballSpinner},
  methods: {
    capitalize,
    formatId(): string {
      let id: string = '';
      if (this.entry < 10) {
        id = '00' + this.entry;
      } else if (this.entry < 100) {
        id = '0' + this.entry;
      } else {
        id = this.entry.toString();
      }
      return id;
    }
  },
  props: {
    url: {
      type: String,
      required: true,
    },
    entry: {
      type: Number,
      required: true,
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
      fetchUrl<IPokemon>(this.url)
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

  <div v-if="pokemon" class="pokemon-card" @mouseenter="isHover = true" @mouseleave="isHover = false">
    <img class="img-fluid"
         :src="isHover
           ? pokemon.sprites.other['official-artwork'].front_shiny
           : pokemon.sprites.other['official-artwork'].front_default"
    />
    <p class="text-center text-muted p-0 m-0">#{{ formatId() }} </p>
    <p class="text-center pokemon-title fw-bold">
      {{ capitalize(pokemon.name) }}
    </p>
  </div>
  <div v-else>
    <PokeballSpinner></PokeballSpinner>
  </div>

</template>

<style scoped>

.pokemon-card {
  background-color: #F0F0F0;
  border: #FF1A1A 0.15rem solid;
  border-radius: 2.5rem;
  padding: 1rem 1.5rem;
  height: 100%;
}

</style>
