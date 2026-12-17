<script lang="ts">
import {defineComponent, type PropType} from 'vue'
import type {IPokemon} from "@/interfaces/IPokemon.ts";

export default defineComponent({
  name: "PokemonCard",
  props: {
    url: {
      type: String,
      require: true,
    },
    search: {
      type: String,
      require: true,
      default: '',
    },
    caught_list: {
      type: Array<number>,
      require: true,
    },
  },
  emits: ['loaded', 'caught', 'see-details'],
  data() {
    return {
      pokemon: null as IPokemon|null,
      caught: false,
      shiny: false,
    }
  },
  created() {
    if (this.url) {
      fetch(this.url)
        .then((response: Response) => {
          return response.json();
        })
        .then((pokemon: IPokemon) => {
          this.pokemon = pokemon;
          this.$emit('loaded');

          if (this.caught_list) {
            if (this.caught_list.includes(pokemon.id)) {
              this.caught = true;
            }
          }
        })
    }
  },
  methods: {
    handleMouseMove(e: MouseEvent) {
      const card = this.$refs.card as HTMLElement;

      if (!card) return;

      const cardRect = card.getBoundingClientRect();

      // Mouse position relative to card
      const x = e.clientX - cardRect.left;
      const y = e.clientY - cardRect.top;

      // Card center
      const centerX = cardRect.width / 2;
      const centerY = cardRect.height / 2;

      // Calculate rotation
      const rotateX = ((y - centerY) / centerY) * 15;
      const rotateY = ((centerX - x) / centerX) * 15;

      // Apply rotation
      card.style.transform =
        `perspective(1000px) scale(1.03) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    },
    handleMouseLeave() {
      const card = this.$refs.card as HTMLElement;

      if (!card) return;

      card.style.transform =
        'perspective(1000px) scale(1) rotateX(0deg) rotateY(0deg)';
    }
  }
})

</script>

<template>
  <div v-if="pokemon && pokemon.name.includes(search)" class="col-3 card-container">
    <div ref="card"
         @mouseenter="shiny = true" :class="{ 'border-secondary border-4': caught }" class="card shadow-lg"
         @mouseleave="shiny = false; handleMouseLeave()"
         @mousemove="handleMouseMove">
      <img v-if="caught" class="position-absolute top-0 start-100 translate-middle captured-badge" src="/images/pokeball.png" style=""/>
      <img v-show="!shiny" :src="pokemon.sprites.other['official-artwork'].front_default" class="card-img-top">
      <img v-show="shiny" :src="pokemon.sprites.other['official-artwork'].front_shiny" class="card-img-top">
      <div class="card-body">
        <div class="row">
          <p class="card-text col-auto">#{{ pokemon.id }}</p>
          <h5 class="card-title col-auto">{{ pokemon.name }}</h5>
        </div>
      </div>
      <a class="btn btn-primary z-2" @click="$emit('see-details', pokemon.id)">See details</a>
      <a class="btn p-0 m-0 stretched-link" @click="caught = !caught; $emit('caught', pokemon.id)"></a>
    </div>
  </div>
</template>

<style scoped>
  .captured-badge {
    width: 3rem;
    height: 3rem;
  }

  .card {
    transition: transform 0.1s ease;
    transform-style: preserve-3d;
    will-change: transform;
  }
</style>
