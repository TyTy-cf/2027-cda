<script lang="ts">
import {defineComponent, type PropType} from 'vue'
import PokemonList from "@/components/PokemonList.vue";
import type {IPokedex} from "@/interfaces/IPokedex.ts";
import PokemonDetails from "@/components/PokemonDetails.vue";

export default defineComponent({
  name: "Pokedex",
  components: {PokemonDetails, PokemonList},
  props: {
    route: {
      type: String,
      default: "main",
    },
  },
  data() {
    return {
      page: {route: 'main'} as {route: string, id?: number},
      loading: true as Boolean,
    }
  },
  methods: {
    seeDetails(pokemonId: number) {
      this.page = {route: 'seeDetails', id: pokemonId};
    }
  },
  created() {
    this.page.route = this.route;
  }
})
</script>

<template>
  <div v-show="!loading" class="">
    <PokemonList v-if="page.route === 'main'" @see-details="seeDetails" @loaded="loading = false"/>
    <PokemonDetails v-if="page.route === 'seeDetails'" :id="page.id" />
  </div>

  <div v-if="loading" class="row justify-content-center vh-100 vw-100 position-absolute top-0 start-0">
    <div class="col-auto align-content-center">
      <div class="pokeball-spinner">
        <img src="/images/pokeball.png" alt="Loading...">
      </div>
    </div>
  </div>
</template>

<style scoped>
.pokeball-spinner img {
  width: 60px;
  height: 60px;
  animation: pokeball-loading 1s infinite;
}
@keyframes pokeball-loading {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
