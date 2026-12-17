<script lang="ts">

import {defineComponent} from 'vue'
import type {IPokemon} from "@/interfaces/IPokemon.ts";
import {capitalize, fetchUrl, formatId} from "@/services/utils.ts";
import PokeballSpinner from "@/PokeballSpinner.vue";
import {CatchService} from "@/services/catch-service.ts";

export default defineComponent({
  name: "PokemonCard",
  components: {PokeballSpinner},
  emits: ['selectedPokemon'],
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
      catchService: new CatchService(),
    }
  },
  methods: {
    capitalize,
    formatId,
    caught(id: number): void {
      this.catchService.catchPokemon(id);
    },
    updateSelection(id: number): void {
      this.$emit('selectedPokemon', id);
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

  <div v-if="pokemon" class="pokemon-card position-relative" @mouseenter="isHover = true" @mouseleave="isHover = false">
    <div class="position-absolute top-right w-100">
      <img :src="catchService.isCaught(pokemon.id) ? '../public/masterball.png' : '../public/pokeball.png'"
           class="w-25"
           @click="caught(pokemon.id)"/>
    </div>
    <img class="img-fluid"
         :src="isHover
           ? pokemon.sprites.other['official-artwork'].front_shiny
           : pokemon.sprites.other['official-artwork'].front_default"
    />
    <p class="text-center text-muted p-0 m-0">#{{ formatId(entry) }} ({{ formatId(pokemon.id) }}) </p>
    <p class="text-center pokemon-title fw-bold c-pointer" @click="updateSelection(pokemon.id)">
      {{ capitalize(pokemon.name) }}
    </p>
  </div>
  <div v-else>
    <PokeballSpinner></PokeballSpinner>
  </div>

</template>

<style scoped>

.c-pointer {
  cursor: pointer;
}

.c-pointer:hover {
  text-decoration: underline;
}

.pokemon-card {
  background-color: #F0F0F0;
  border: #FF1A1A 0.15rem solid;
  border-radius: 2.5rem;
  padding: 1rem 1.5rem .25rem;
  height: 100%;
}

.top-right {
  top: -6%;
  left: 83%;
  z-index: 999;

  img {
    cursor: pointer;
  }
}


</style>
