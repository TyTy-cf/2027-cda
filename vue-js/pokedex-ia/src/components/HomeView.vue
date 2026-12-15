<script lang="ts">

import { defineComponent } from 'vue';
import type {IPagination} from "@/interfaces/IPagination.ts";
import type {IPokemon} from "@/interfaces/IPokemon.ts";

// const response: Response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");
// const pokemons: IPagination = await response.json();

export default defineComponent({

    name: 'HomeView',
  data() {
    return {
      pokemons: [] as IPokemon[],
    }
  },
  created() {
    for (let i = 1; i <= 151; i++) {
      fetch(`https://pokeapi.co/api/v2/pokemon/${i}/`)
        .then(response => response.json())
        .then((pokemon: IPokemon) => {
            if(pokemon.id)
              this.pokemons.push(pokemon);
        });
    }

  },
  computed: {
    loading(): boolean {
      return this.pokemons.length < 151;
    }
  }

})



</script>

<template>
  <header>
    <img alt="pokedex logo du tournoi extrème" class="logo" src="/logo-poke.png" />



  <div class="greetings">
    <h1 class="yellow">Welcome to the Pokedex</h1>
  </div>

  </header>
  <main>
    <div class="row">
      <div v-for="pokemon in pokemons" :key="pokemon.id" class="col-lg-2 col-md-4 col-6">
        <img class="img-fluid" :src="pokemon.sprites.other['official-artwork'].front_default ?? undefined" :alt="pokemon.name" />
        <p>{{ pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1) }}</p>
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
