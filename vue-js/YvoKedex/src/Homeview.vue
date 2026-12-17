<script lang="ts">
import {defineComponent} from 'vue'
import Pokedex from "@/components/Pokedex.vue";
import type {IPokedex} from "@/interfaces/IPokedex.ts";
import type {IPage} from "@/interfaces/IPage.ts";

export default defineComponent({
  name: "Homeview",
  components: {Pokedex},
  data() {
    return {
      route: "main",
    }
  },
  methods: {
    goTo(route: string) {
      this.route = '';
      this.route = route;
    }
  }
})
</script>

<template>
  <div class="container">
    <div class="row align-self-center justify-content-center mb-3">
      <div class="col-5"><a @click="goTo('main')" class="btn" ><img src="/images/Logo%20futuriste%20YvoKedex%20chromé.png" alt="Logo YvoKedex" class="img-fluid rounded"></a></div>
    </div>
    <Pokedex :route="route" :key="route" />
  </div>
</template>

<style scoped>

</style>
