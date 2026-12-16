<script lang="ts">
import {defineComponent, type PropType} from 'vue'
import PokemonCard from "@/components/PokemonCard.vue";
import type {IPokedex} from "@/interfaces/IPokedex.ts";

export default defineComponent({
  name: "PokemonList",
  components: {PokemonCard},
  props: {
    url: {
      type: String,
      require: true,
    }
  },
  data() {
    return {
      search: '',
      pokedex: null as IPokedex|null,
      loadedNb: 0,
      caught_list: [] as number[],
    }
  },
  created() {
    this.caught_list = JSON.parse(<string>localStorage.getItem("caught_list"));

    if (this.url) {
      fetch(this.url)
        .then((response: Response) => {
          return response.json();
        })
        .then((pokedex: IPokedex) => {
          this.pokedex = pokedex;
        })
    }
  },
  computed: {
    loading() {
      return this.loadedNb !== this.pokedex?.pokemon_entries.length;
    },
  },
  methods: {
    getPokemonUrl(speciesUrl: string): string {
      return speciesUrl.replace('-species', '');
    },
    increaseLoaded() {
      this.loadedNb ++;
    },
    catchPkmn(pokemon_id: number) {
      if (!this.caught_list.includes(pokemon_id)) {
        this.caught_list.push(pokemon_id);
      }
      else {
        const index = this.caught_list.indexOf(pokemon_id);
        if (index > -1) {
          this.caught_list.splice(index, 1);
        }
      }
      localStorage['caught_list'] = JSON.stringify(this.caught_list);
    }
  }
})
</script>

<template>
  <div v-show="!loading" class="">
    <div class="input-group mb-4">
      <input type="text" class="form-control" v-model="search" placeholder="Géronimo, Charapuce....">
    </div>
    <div v-if="pokedex" class="row row-gap-4">
      <PokemonCard v-for="p in pokedex.pokemon_entries" :key="p.entry_number" :url="getPokemonUrl(p.pokemon_species.url)" :search="search" :caught_list="caught_list" @loaded="increaseLoaded" @caught="catchPkmn"/>
    </div>
  </div>

  <div v-if="loading" class="row justify-content-center vh-100 vw-100 position-absolute top-0 start-0"><div class="col-auto align-content-center">
    <div class="pokeball-spinner">
      <img src="/images/pokeball.png" alt="Loading...">
    </div>
  </div></div>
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
