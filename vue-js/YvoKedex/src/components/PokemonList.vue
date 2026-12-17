<script lang="ts">
import {defineComponent, type PropType} from 'vue'
import PokemonCard from "@/components/PokemonCard.vue";
import type {IPokedex} from "@/interfaces/IPokedex.ts";
import type {IPage} from "@/interfaces/IPage.ts";

export default defineComponent({
  name: "PokemonList",
  components: {PokemonCard},
  emits: ['see-details', 'loaded'],
  data() {
    return {
      search: '',
      pokedex: null as IPokedex|null,
      loadedNb: 0,
      caught_list: [] as number[],
      pokedex_list: null as IPage|null,
      selected_pokedex: "https://pokeapi.co/api/v2/pokedex/2/",
    }
  },
  created() {
    this.caught_list = JSON.parse(<string>localStorage.getItem("caught_list"));

    this.selected_pokedex = localStorage['selected_pokedex'] || "https://pokeapi.co/api/v2/pokedex/2/";

    fetch(`https://pokeapi.co/api/v2/pokedex?limit=35`)
      .then((response: Response) => {
        return response.json();
      })
      .then((pokedex_list: IPage) => {
        this.pokedex_list = pokedex_list;
      })

    this.pokedexSelected();
  },
  watch: {
    loadedNb: {
      handler(nb) {
        if (this.pokedex) {
          if (nb === this.pokedex.pokemon_entries.length) {
            this.$emit('loaded');
          }
        }
      }
    },
    selected_pokedex: {
      handler(selected_pokedex: string) {
        localStorage['selected_pokedex'] = selected_pokedex;
      }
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
    },
    seeDetails(pokemonId: number) {
      this.$emit('see-details', pokemonId);
    },
    pokedexSelected() {
      if (this.selected_pokedex) {
        fetch(this.selected_pokedex)
          .then((response: Response) => {
            console.log('response');
            return response.json();
          })
          .then((pokedex: IPokedex) => {
            this.pokedex = pokedex;
          })
      }
    }
  },
})
</script>

<template>
  <div v-if="pokedex_list" class="row align-self-center mb-3">
    <div class="col-5">
      <label for="pokedex-select" class="form-label">Choose a Pokedex:</label>
      <select name="pokedex-select" id="pokedex-select" class="form-select" v-model="selected_pokedex" @input="pokedexSelected" aria-label="Pokedex Select">
        <option v-for="p in pokedex_list.results" :value="p.url" >{{ p.name }}</option>
      </select>
    </div>
  </div>

  <div class="input-group mb-4">
    <input type="text" class="form-control" v-model="search" placeholder="Géronimo, Charapuce....">
  </div>
  <div v-if="pokedex" class="row row-gap-4">
    <PokemonCard v-for="p in pokedex.pokemon_entries" :key="p.entry_number"
                 :url="getPokemonUrl(p.pokemon_species.url)" :search="search" :caught_list="caught_list"
                 @loaded="increaseLoaded" @caught="catchPkmn" @see-details="seeDetails"/>
  </div>
</template>

<style scoped>
</style>
