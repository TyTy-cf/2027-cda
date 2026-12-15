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
  <header>
    <img alt="pokedex logo du tournoi extrème" class="logo" src="/logo-poke.png" />



  <div class="greetings">
    <h1 class="yellow">Welcome to the Pokedex</h1>
  </div>

  </header>

   <div class="row">
    <div v-for="pokemon in pokemons.result" :key="pokemon.name" class="col-2">
      <p>{{ pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1) }}</p>
    </div>
  </div>

  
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
