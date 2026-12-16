<script lang="ts">
import { defineComponent } from 'vue'
import PokemonPokedex from './Pokedex.vue'

export default defineComponent({
  name: 'App',
  components: { PokemonPokedex },
})
</script>

<template>
  <PokemonPokedex />
</template>

<style scoped></style>
