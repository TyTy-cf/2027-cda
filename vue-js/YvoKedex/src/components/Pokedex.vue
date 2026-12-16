<script lang="ts">
import {defineComponent} from 'vue'
import PokemonList from "@/components/PokemonList.vue";

export default defineComponent({
  name: "Pokedex",
  components: {PokemonList}
})
</script>

<template>
    <PokemonList/>
</template>

<style scoped>

</style>
