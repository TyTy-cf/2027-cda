<script lang="ts">

import {defineComponent} from "vue";
import {capitalize, fetchUrl} from "@/services/utils.ts";
import PokemonCard from "@/PokemonCard.vue";
import type {IPokedex} from "@/interfaces/IPokedex.ts";
import PokeballSpinner from "@/PokeballSpinner.vue";
import type {IPokedexEntry} from "@/interfaces/IPokedexEntry.ts";
import type {IPokemon} from "@/interfaces/IPokemon.ts";
import PokemonDetail from "@/PokemonDetail.vue";

export default defineComponent({
  name: 'Pokedex',
  components: {PokemonDetail, PokemonCard, PokeballSpinner},
  props: {
    url: {
      type: String,
      required: true,
    },
    searchTerms: {
      type: String,
      required: true,
    }
  },
  data() {
    return {
      pokedex: null as IPokedex|null,
      selectedPokemon: null as string|null,
    }
  },
  methods: {
    capitalize,
    filterPokemons(): IPokedexEntry[] {
      if (!this.pokedex) return [];
      return this.pokedex.pokemon_entries.filter((p) =>
          p.pokemon_species.name.includes(this.searchTerms.toLowerCase())
      );
    },
    updateView(id: number): void {
      this.selectedPokemon = `https://pokeapi.co/api/v2/pokemon/${id}/`;
    }
  },
  created(): void {
    if (!this.url) return;
    fetchUrl<IPokedex>(this.url)
      .then((pokedex: IPokedex) => {
        if (pokedex.id) {
          this.pokedex = pokedex;
        }
      });
  },
  computed: {
    countPokemons(): number {
      return this.filterPokemons().length;
    }
  }
});

</script>

<template>

  <div class="mt-3">
    <div v-if="pokedex && !selectedPokemon" class="row row-pokedex">
      <p class="fw-bold fs-2 m-0">{{ countPokemons }} Pokémons</p>
      <div class="col-lg-2 col-md-3 col-12"
           v-for="p in filterPokemons()"
           :key="p.entry_number">
        <PokemonCard
            :url="p.pokemon_species.url.replace('-species', '')"
            :entry="p.entry_number"
            @selectedPokemon="updateView"
        >
        </PokemonCard>
      </div>
    </div>
    <div v-else-if="selectedPokemon">
      <PokemonDetail :url="selectedPokemon" @resetPokemon="selectedPokemon = null"></PokemonDetail>
    </div>
    <div v-else>
      <PokeballSpinner ball="super" fullscreen></PokeballSpinner>
    </div>
  </div>

</template>

<style scoped>

.row-pokedex > * {
  padding-top: calc(var(--bs-gutter-x) * .5);
  padding-bottom: calc(var(--bs-gutter-x) * .5);
}

</style>
