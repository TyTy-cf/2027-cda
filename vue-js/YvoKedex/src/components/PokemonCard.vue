<script lang="ts">
import {defineComponent, type PropType} from 'vue'
import type {IPokemon} from "@/interfaces/IPokemon.ts";

export default defineComponent({
  name: "PokemonCard",
  props: {
    url: {
      type: String,
      require: true,
    }
  },
  emits: ['loaded'],
  data() {
    return {
      pokemon: null as IPokemon|null,
      caught: false,
      shiny: false,
    }
  },
  created() {
    if (this.url) {
      fetch(this.url)
        .then((response: Response) => {
          return response.json();
        })
        .then((pokemon: IPokemon) => {
          this.pokemon = pokemon;
          this.$emit('loaded');
        })
    }
  }
})
</script>

<template>
  <div v-if="pokemon" class="col-3">
    <div @mouseenter="shiny = true" @mouseleave="shiny = false" :class="{ 'text-bg-primary': caught }" class="card">
      <img v-show="!shiny" :src="pokemon.sprites.other['official-artwork'].front_default" class="card-img-top">
      <img v-show="shiny" :src="pokemon.sprites.other['official-artwork'].front_shiny" class="card-img-top">
      <div class="card-body">
        <h5 class="card-title">{{ pokemon.name }}</h5>
        <p class="card-text">#{{ pokemon.id }}</p>
        <p class="card-text">Caught : {{ caught }}</p>
      </div>
      <a class="btn stretched-link" @click="caught = !caught"></a>
    </div>
  </div>
</template>

<style scoped>

</style>
