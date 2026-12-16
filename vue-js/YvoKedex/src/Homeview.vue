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
      pokedex_list: null as IPage|null,
      selected_pokedex: "https://pokeapi.co/api/v2/pokedex/2/",
    }
  },
  watch: {
    selected_pokedex: {
      handler(selected_pokedex: string) {
        localStorage['selected_pokedex'] = selected_pokedex;
      }
    },
  },
  created() {
    this.selected_pokedex = localStorage['selected_pokedex'] || "https://pokeapi.co/api/v2/pokedex/2/";

    fetch(`https://pokeapi.co/api/v2/pokedex?limit=35`)
      .then((response: Response) => {
        return response.json();
      })
      .then((pokedex_list: IPage) => {
        this.pokedex_list = pokedex_list;
      })
  },
})
</script>

<template>
  <div class="container">
    <div class="row align-self-center justify-content-center mb-3">
      <div class="col-5"><img src="/images/Logo%20futuriste%20YvoKedex%20chromé.png" alt="Logo YvoKedex" class="img-fluid rounded"></div>
    </div>
    <div v-if="pokedex_list" class="row align-self-center mb-3">
      <div class="col-5">
        <label for="pokedex-select" class="form-label">Choose a Pokedex:</label>
        <select name="pokedex-select" id="pokedex-select" class="form-select" v-model="selected_pokedex" aria-label="Pokedex Select">
          <option v-for="p in pokedex_list.results" :value="p.url" >{{ p.name }}</option>
        </select>
      </div>
    </div>
    <Pokedex :key="selected_pokedex" :url="selected_pokedex" />
  </div>
</template>

<style scoped>

</style>
