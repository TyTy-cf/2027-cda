<script lang="ts">
import {defineComponent} from 'vue'
import type {IPokemon} from "@/interfaces/IPokemon.ts";
import {capitalize, fetchUrl, formatId} from "@/services/utils.ts";
import PokeballSpinner from "@/PokeballSpinner.vue";
import TypeComponent from "@/TypeComponent.vue";
import AbilityComponent from "@/AbilityComponent.vue";

export default defineComponent({
  name: "PokemonDetail",
  components: {AbilityComponent, TypeComponent, PokeballSpinner},
  emits: ['resetPokemon'],
  props: {
    url: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      pokemon: null as IPokemon|null,
      isHover: Boolean(false),
      shinyClick : Boolean (false),
    }
  },
  methods: {
    formatId,
    capitalize,
    resetPokemon(): void {
      this.$emit('resetPokemon', null);
    },
    getStats(stats: string): number {
      let statValue: number = 0;
      if (!this.pokemon) return statValue;
      for (const stat of this.pokemon.stats) {
        if (stat.stat.name === stats) {
          statValue = stat.base_stat;
        }
      }
      return statValue;
    }
  },
  created(): void {
    if (this.url) {
      fetchUrl<IPokemon>(this.url)
        .then((pokemon: IPokemon) => {
          if (pokemon.id) {
            this.pokemon = pokemon;
          }
        });
    }
  },
})
</script>

<template>

  <div v-if="pokemon">
    <div class="d-flex">
      <div class="ms-0 my-auto">
        <button class="btn btn-primary" @click="resetPokemon">
         Retour au Pokédex
        </button>
      </div>
      <h2 class="mx-auto">
        <p class="text-center pokemon-title fw-bold">
          {{ capitalize(pokemon.name) }} <span class="text-muted">#{{ formatId(pokemon.id) }}</span>
        </p>
      </h2>
    </div>

    <div class="row">
      <div class="col-md-6 col-12">
        <img class="img-fluid mx-auto d-block"
             @mouseenter="isHover = true"
             @mouseleave="isHover = false"
             :src="isHover || shinyClick
             ? pokemon.sprites.other['official-artwork'].front_shiny
             : pokemon.sprites.other['official-artwork'].front_default"
        />
        <button class="btn" @click="shinyClick = !shinyClick">Chromatique</button>
      </div>
      <div class="col-md-6 col-12">
        <div class="d-flex gap-2">
          <TypeComponent v-for="type in pokemon.types"
                         :url="type.type.url"
                         :key="type.type.name"
          ></TypeComponent>
        </div>
        <table class="mt-4 table table-striped table-borderless text-center">
          <thead>
            <tr>
              <td>HP</td>
              <td>ATK</td>
              <td>DEF</td>
              <td>SPA</td>
              <td>SPD</td>
              <td>SPE</td>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{{ getStats('hp') }}</td>
              <td>{{ getStats('attack') }}</td>
              <td>{{ getStats('defense') }}</td>
              <td>{{ getStats('special-attack') }}</td>
              <td>{{ getStats('special-defense') }}</td>
              <td>{{ getStats('speed') }}</td>
            </tr>
          </tbody>
        </table>
        <AbilityComponent v-for="ability in pokemon.abilities"
                        :is-hidden="ability.is_hidden"
                        :url="ability.ability.url"
                        :key="ability.ability.name"
                          class="mt-2"
        ></AbilityComponent>
      </div>
    </div>
  </div>
  <div v-else>
    <PokeballSpinner ball="hyper" size="3rem"></PokeballSpinner>
  </div>

</template>

<style scoped>

</style>
