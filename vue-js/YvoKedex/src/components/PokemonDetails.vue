<script lang="ts">
import {defineComponent} from 'vue'

export default defineComponent({
  name: "PokemonDetails",
  props: {
    id: {
      type: Number,
      require: true,
    }
  }
})
</script>

<template>
  <h1>{{ id }}</h1>
</template>

<style scoped>

</style>
