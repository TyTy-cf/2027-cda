<script setup lang="ts">

import {ref} from "vue";
import PokemonType from "@/PokemonType.vue";
import type {IType} from "@/interfaces/IType.ts";

const types = ref<IType>();
const  url  = defineProps<{
  url: String
  }>();

)
const emit = defineEmits<{
  addType: [pokemon: PokemonType]
}>()

function addType() {
  emit("addType", pokemon.id)
}

async function fetchPokemonType(id: number) {
  const types = await types.getAll();

}


</script>

<template>

  <p class="pokemon-type" v-for="type in types" :key="type.id">{{ pokemon.type }}</p>

</template>

<style scoped>

</style>
