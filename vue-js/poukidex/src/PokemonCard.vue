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
  data() {
    return{
      pokemon: {} as IPokemon
    }
  }
})
</script>

<template>
<div>
  <img class="img-fluid"
  :src="pokemon.sprites.other[`official-artwork`].front_default">

</div>
</template>

<style scoped>

</style>
