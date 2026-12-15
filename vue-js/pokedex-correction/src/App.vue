<script setup lang="ts">

import type {IPagination} from "@/interfaces/IPagination.ts";

// const response: Response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");
// const pokemons: IPagination = await response.json();

const pokemons: IPagination = {
  count: 6,
  previous: null,
  next: null,
  result: [
    { name: "bulbasaur", url: "https://pokeapi.co/api/v2/pokemon/1/" },
    { name: "ivysaur", url: "https://pokeapi.co/api/v2/pokemon/2/" },
    { name: "venusaur", url: "https://pokeapi.co/api/v2/pokemon/3/" },
    { name: "charmander", url: "https://pokeapi.co/api/v2/pokemon/4/" },
    { name: "charmeleon", url: "https://pokeapi.co/api/v2/pokemon/5/" },
    { name: "charizard", url: "https://pokeapi.co/api/v2/pokemon/6/" },
  ]
}

</script>

<template>
  <h1>Pokédex Gen 1</h1>
  <div class="row">
    <div v-for="pokemon in pokemons.result" :key="pokemon.name" class="col-2">
      <p>{{ pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1) }}</p>
    </div>
  </div>
</template>

<style scoped></style>
