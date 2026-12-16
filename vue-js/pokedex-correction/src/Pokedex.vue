<script lang="ts">

import {defineComponent} from "vue";
import {capitalize, fetchUrl} from "@/services/utils.ts";
import PokemonCard from "@/PokemonCard.vue";
import type {IPokedex} from "@/interfaces/IPokedex.ts";
import PokeballSpinner from "@/PokeballSpinner.vue";

export default defineComponent({
  name: 'Pokedex',
  components: {PokemonCard, PokeballSpinner},
  methods: {
    capitalize
  },
  props: {
    url: {
      type: String,
      required: true,
    }
  },
  data() {
    return {
      pokedex: null as IPokedex|null,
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
  }
});

</script>

<template>

  <div class="mt-3">
    <div v-if="pokedex" class="row row-pokedex">
      <div class="col-lg-2 col-md-3 col-12"
           v-for="p in pokedex.pokemon_entries"
           :key="p.entry_number">
        <PokemonCard
            :url="p.pokemon_species.url.replace('-species', '')"
            :entry="p.entry_number">
        </PokemonCard>
      </div>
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
