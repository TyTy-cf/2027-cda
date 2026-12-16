<script setup lang="ts">

import type {IPokemon} from "@/interfaces/IPokemon.ts";
import PokemonList from "@/components/PokemonList.vue";

</script>

<template>
  <div class="container">
    <div class="row align-self-center">
      <div class="col-5"><img src="/images/Logo%20gaming%20futuriste%20YvoKedex.png" alt="Logo YvoKedex" class="img-fluid rounded"></div>
      <div class="col align-self-center"><h1 :style="{ color: 'green' }" class="h1 h-100">YvoKedex</h1></div>
    </div>
    <PokemonList/>
  </div>
</template>

<style scoped></style>
