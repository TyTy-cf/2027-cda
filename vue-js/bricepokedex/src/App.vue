<script setup lang="ts">
import { ref } from 'vue'
const shiny = ref(false)
import type { IPokemon } from './Interfaces/IPokemon'

function getSprites(id: number) {
  const url =
    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork'
  return {
    other: {
      'official-artwork': {
        front_default: `${url}/${id}.png`,
        front_shiny: `${url}/shiny/${id}.png`,
      },
    },
  }
}

const pokemons: IPokemon[] = [
  {
    id: 1,
    name: 'bulbasaur',
    types: ['grass', 'poison'],
    base_experience: 64,
    height: 7,
    is_default: true,
    order: 1,
    weight: 69,
    abilities: [
      {
        ability: { name: 'overgrow', url: 'https://pokeapi.co/api/v2/ability/65/' },
        is_hidden: false,
        slot: 1,
      },
      {
        ability: { name: 'chlorophyll', url: 'https://pokeapi.co/api/v2/ability/34/' },
        is_hidden: true,
        slot: 3,
      },
    ],
    sprites: getSprites(1),
    stats: [
      { base_stat: 45, effort: 0, stat: { name: 'hp', url: 'https://pokeapi.co/api/v2/stat/1/' } },
      {
        base_stat: 49,
        effort: 0,
        stat: { name: 'attack', url: 'https://pokeapi.co/api/v2/stat/2/' },
      },
      {
        base_stat: 49,
        effort: 0,
        stat: { name: 'defense', url: 'https://pokeapi.co/api/v2/stat/3/' },
      },
      {
        base_stat: 65,
        effort: 1,
        stat: { name: 'special-attack', url: 'https://pokeapi.co/api/v2/stat/4/' },
      },
      {
        base_stat: 65,
        effort: 0,
        stat: { name: 'special-defense', url: 'https://pokeapi.co/api/v2/stat/5/' },
      },
      {
        base_stat: 45,
        effort: 0,
        stat: { name: 'speed', url: 'https://pokeapi.co/api/v2/stat/6/' },
      },
    ],
  },
  {
    id: 2,
    name: 'ivysaur',
    types: ['grass', 'poison'],
    base_experience: 142,
    height: 10,
    is_default: true,
    order: 2,
    weight: 130,
    abilities: [
      {
        ability: { name: 'overgrow', url: 'https://pokeapi.co/api/v2/ability/65/' },
        is_hidden: false,
        slot: 1,
      },
      {
        ability: { name: 'chlorophyll', url: 'https://pokeapi.co/api/v2/ability/34/' },
        is_hidden: true,
        slot: 3,
      },
    ],
    sprites: getSprites(2),
    stats: [
      { base_stat: 60, effort: 0, stat: { name: 'hp', url: 'https://pokeapi.co/api/v2/stat/1/' } },
      {
        base_stat: 62,
        effort: 0,
        stat: { name: 'attack', url: 'https://pokeapi.co/api/v2/stat/2/' },
      },
      {
        base_stat: 63,
        effort: 0,
        stat: { name: 'defense', url: 'https://pokeapi.co/api/v2/stat/3/' },
      },
      {
        base_stat: 80,
        effort: 1,
        stat: { name: 'special-attack', url: 'https://pokeapi.co/api/v2/stat/4/' },
      },
      {
        base_stat: 80,
        effort: 1,
        stat: { name: 'special-defense', url: 'https://pokeapi.co/api/v2/stat/5/' },
      },
      {
        base_stat: 60,
        effort: 0,
        stat: { name: 'speed', url: 'https://pokeapi.co/api/v2/stat/6/' },
      },
    ],
  },
  {
    id: 3,
    name: 'venusaur',
    types: ['grass', 'poison'],
    base_experience: 263,
    height: 20,
    is_default: true,
    order: 3,
    weight: 1000,
    abilities: [
      {
        ability: { name: 'overgrow', url: 'https://pokeapi.co/api/v2/ability/65/' },
        is_hidden: false,
        slot: 1,
      },
      {
        ability: { name: 'chlorophyll', url: 'https://pokeapi.co/api/v2/ability/34/' },
        is_hidden: true,
        slot: 3,
      },
    ],
    sprites: getSprites(3),
    stats: [
      { base_stat: 80, effort: 0, stat: { name: 'hp', url: 'https://pokeapi.co/api/v2/stat/1/' } },
      {
        base_stat: 82,
        effort: 0,
        stat: { name: 'attack', url: 'https://pokeapi.co/api/v2/stat/2/' },
      },
      {
        base_stat: 83,
        effort: 0,
        stat: { name: 'defense', url: 'https://pokeapi.co/api/v2/stat/3/' },
      },
      {
        base_stat: 100,
        effort: 2,
        stat: { name: 'special-attack', url: 'https://pokeapi.co/api/v2/stat/4/' },
      },
      {
        base_stat: 100,
        effort: 1,
        stat: { name: 'special-defense', url: 'https://pokeapi.co/api/v2/stat/5/' },
      },
      {
        base_stat: 80,
        effort: 0,
        stat: { name: 'speed', url: 'https://pokeapi.co/api/v2/stat/6/' },
      },
    ],
  },
  {
    id: 4,
    name: 'charmander',
    types: ['fire'],
    base_experience: 62,
    height: 6,
    is_default: true,
    order: 5,
    weight: 85,
    abilities: [
      {
        ability: { name: 'blaze', url: 'https://pokeapi.co/api/v2/ability/66/' },
        is_hidden: false,
        slot: 1,
      },
      {
        ability: { name: 'solar-power', url: 'https://pokeapi.co/api/v2/ability/94/' },
        is_hidden: true,
        slot: 3,
      },
    ],
    sprites: getSprites(4),
    stats: [
      { base_stat: 39, effort: 0, stat: { name: 'hp', url: 'https://pokeapi.co/api/v2/stat/1/' } },
      {
        base_stat: 52,
        effort: 0,
        stat: { name: 'attack', url: 'https://pokeapi.co/api/v2/stat/2/' },
      },
      {
        base_stat: 43,
        effort: 0,
        stat: { name: 'defense', url: 'https://pokeapi.co/api/v2/stat/3/' },
      },
      {
        base_stat: 60,
        effort: 0,
        stat: { name: 'special-attack', url: 'https://pokeapi.co/api/v2/stat/4/' },
      },
      {
        base_stat: 50,
        effort: 0,
        stat: { name: 'special-defense', url: 'https://pokeapi.co/api/v2/stat/5/' },
      },
      {
        base_stat: 65,
        effort: 1,
        stat: { name: 'speed', url: 'https://pokeapi.co/api/v2/stat/6/' },
      },
    ],
  },
  {
    id: 5,
    name: 'charmeleon',
    types: ['fire'],
    base_experience: 142,
    height: 11,
    is_default: true,
    order: 6,
    weight: 190,
    abilities: [
      {
        ability: { name: 'blaze', url: 'https://pokeapi.co/api/v2/ability/66/' },
        is_hidden: false,
        slot: 1,
      },
      {
        ability: { name: 'solar-power', url: 'https://pokeapi.co/api/v2/ability/94/' },
        is_hidden: true,
        slot: 3,
      },
    ],
    sprites: getSprites(5),
    stats: [
      { base_stat: 58, effort: 0, stat: { name: 'hp', url: 'https://pokeapi.co/api/v2/stat/1/' } },
      {
        base_stat: 64,
        effort: 0,
        stat: { name: 'attack', url: 'https://pokeapi.co/api/v2/stat/2/' },
      },
      {
        base_stat: 58,
        effort: 0,
        stat: { name: 'defense', url: 'https://pokeapi.co/api/v2/stat/3/' },
      },
      {
        base_stat: 80,
        effort: 1,
        stat: { name: 'special-attack', url: 'https://pokeapi.co/api/v2/stat/4/' },
      },
      {
        base_stat: 65,
        effort: 0,
        stat: { name: 'special-defense', url: 'https://pokeapi.co/api/v2/stat/5/' },
      },
      {
        base_stat: 80,
        effort: 1,
        stat: { name: 'speed', url: 'https://pokeapi.co/api/v2/stat/6/' },
      },
    ],
  },
  {
    id: 6,
    name: 'charizard',
    types: ['fire', 'flying'],
    base_experience: 267,
    height: 17,
    is_default: true,
    order: 7,
    weight: 905,
    abilities: [
      {
        ability: { name: 'blaze', url: 'https://pokeapi.co/api/v2/ability/66/' },
        is_hidden: false,
        slot: 1,
      },
      {
        ability: { name: 'solar-power', url: 'https://pokeapi.co/api/v2/ability/94/' },
        is_hidden: true,
        slot: 3,
      },
    ],
    sprites: getSprites(6),
    stats: [
      { base_stat: 78, effort: 0, stat: { name: 'hp', url: 'https://pokeapi.co/api/v2/stat/1/' } },
      {
        base_stat: 84,
        effort: 0,
        stat: { name: 'attack', url: 'https://pokeapi.co/api/v2/stat/2/' },
      },
      {
        base_stat: 78,
        effort: 0,
        stat: { name: 'defense', url: 'https://pokeapi.co/api/v2/stat/3/' },
      },
      {
        base_stat: 109,
        effort: 3,
        stat: { name: 'special-attack', url: 'https://pokeapi.co/api/v2/stat/4/' },
      },
      {
        base_stat: 85,
        effort: 0,
        stat: { name: 'special-defense', url: 'https://pokeapi.co/api/v2/stat/5/' },
      },
      {
        base_stat: 100,
        effort: 0,
        stat: { name: 'speed', url: 'https://pokeapi.co/api/v2/stat/6/' },
      },
    ],
  },
]
</script>

<template>
  <div class="dex" :class="{ alternate: shiny }">
    <header>
      <div class="container d-flex align-items-center gap-3">
        <span class="lens" aria-hidden="true"></span>
        <h1>Pokédex</h1>
        <span class="lights" aria-hidden="true"></span>
        <span class="speaker ms-auto" aria-hidden="true"></span>
      </div>
    </header>
    <main class="container py-5">
      <div class="d-flex align-items-center justify-content-between mb-4">
        <div>
          <div class="label">Kanto / Gen 01</div>
          <h2 class="mb-0 fw-bold">
            Pokémon <small>{{ pokemons.length }}</small>
          </h2>
        </div>
        <button type="button" :aria-pressed="shiny" @click="shiny = !shiny">
          <span aria-hidden="true">✦</span> Shiny
        </button>
      </div>
      <div class="row g-3">
        <div v-for="pokemon in pokemons" :key="pokemon.id" class="col-6 col-md-4 col-xl-2">
          <article class="card h-100" tabindex="0">
            <div class="screen" :class="pokemon.types[0]">
              <span class="number">#{{ String(pokemon.id).padStart(3, '0') }}</span>
              <img
                class="normal"
                :src="pokemon.sprites.other['official-artwork'].front_default"
                :alt="pokemon.name"
              />
              <img
                class="shiny"
                :src="pokemon.sprites.other['official-artwork'].front_shiny"
                :alt="`Shiny ${pokemon.name}`"
              />
            </div>
            <div class="text-center p-2 pb-3 text-capitalize">
              <h3 class="mt-1">{{ pokemon.name }}</h3>
              <span v-for="type in pokemon.types" :key="type" class="type" :class="type">{{
                type
              }}</span>
              <dl class="d-flex my-3">
                <div>
                  <dt class="label">Height</dt>
                  <dd>{{ pokemon.height / 10 }} m</dd>
                </div>
                <div>
                  <dt class="label">Weight</dt>
                  <dd>{{ pokemon.weight / 10 }} kg</dd>
                </div>
              </dl>
              <h4 class="label mb-1">Abilities</h4>
              <div v-for="entry in pokemon.abilities" :key="entry.slot" class="ability">
                {{ entry.ability.name.replaceAll('-', ' ') }}
                <span v-if="entry.is_hidden" class="hidden-label">Hidden</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.dex {
  --ink: #1b2b40;
  min-height: 100vh;
  color: var(--ink);
  background: radial-gradient(#cfd9e3 1px, transparent 1px) 0 0 / 16px 16px #eff4f8;
}
header {
  background: linear-gradient(#fa4052, #dc1936);
  padding: 21px 0;
  border-bottom: 5px solid var(--ink);
  box-shadow:
    inset 0 -6px #b5112c,
    0 4px #20324920;
}
.lens {
  width: 54px;
  aspect-ratio: 1;
  border-radius: 50%;
  border: 5px solid white;
  box-shadow:
    0 0 0 3px var(--ink),
    0 5px #92152e;
  background: radial-gradient(circle at 32% 26%, white 9%, #78efff 12%, #0099ef 48%, #133995 75%);
}
h1 {
  margin: 0;
  color: white;
  font-weight: 1000;
  letter-spacing: -0.05em;
  text-shadow: 0 3px var(--ink);
}
.lights {
  align-self: flex-start;
  margin-top: 6px;
  width: 13px;
  height: 13px;
  border-radius: 50%;
  background: #ff8291;
  box-shadow:
    0 0 0 2px var(--ink),
    22px 0 #ffda44,
    22px 0 0 2px var(--ink),
    44px 0 #4af8ac,
    44px 0 0 2px var(--ink);
}
.speaker {
  width: 62px;
  height: 6px;
  background: var(--ink);
  border-radius: 6px;
  box-shadow:
    0 12px var(--ink),
    0 -12px var(--ink);
  transform: skew(-20deg);
}
.label,
.number,
small {
  font: bold 0.72rem/1.5 monospace;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: #53647a;
}
small,
.number {
  vertical-align: middle;
  border-radius: 8px;
  padding: 4px 9px;
  background: var(--ink);
  color: white;
}
button,
.card {
  border: 2px solid var(--ink);
  border-radius: 18px;
  box-shadow: 0 4px var(--ink);
  background: white;
  color: var(--ink);
}
button {
  padding: 7px 16px;
  font-weight: 750;
}
button:hover,
button[aria-pressed='true'] {
  background: #ffe168;
}
.card {
  overflow: hidden;
}
.grass {
  --accent: #158461;
  --tint: #c2f2dc;
}
.fire {
  --accent: #c6441a;
  --tint: #ffdbc3;
}
.poison {
  --accent: #8e46ad;
}
.flying {
  --accent: #5266b4;
}
.screen {
  position: relative;
  aspect-ratio: 1;
  background: var(--tint);
  border-bottom: 2px solid var(--ink);
}
.screen::before {
  content: '';
  position: absolute;
  inset: 10%;
  border-radius: 50%;
  border: 9px solid white;
  background:
    radial-gradient(circle, var(--tint) 13%, white 14% 23%, transparent 24%),
    linear-gradient(transparent 46%, white 46% 54%, transparent 54%);
  opacity: 0.65;
  transform: rotate(-25deg);
}
.number {
  position: absolute;
  top: 7px;
  left: 7px;
}
img {
  position: absolute;
  width: 84%;
  left: 8%;
  bottom: 1%;
  filter: drop-shadow(0 6px 3px #16283b33);
}
.shiny,
.alternate .normal,
.card:is(:hover, :focus-visible) .normal {
  visibility: hidden;
}
.alternate .shiny,
.card:is(:hover, :focus-visible) .shiny {
  visibility: visible;
}
.alternate .screen,
.card:is(:hover, :focus-visible) .screen {
  --tint: #ffedab;
}
.card:focus-visible {
  outline: 3px solid #006ec7;
  outline-offset: 5px;
}
h3 {
  font-size: clamp(1rem, 1.5vw, 1.3rem);
  font-weight: 800;
}
.type {
  display: inline-block;
  background: var(--accent);
  color: white;
  border-radius: 20px;
  padding: 3px 10px;
  margin: 0 2px;
  font-size: 0.75rem;
  font-weight: 700;
}
dl {
  border-block: 1px solid #dbe3eb;
  padding: 10px 0;
}
dl div {
  flex: 1;
}
dl div + div {
  border-left: 1px solid #dbe3eb;
}
dd {
  margin: 0;
  font-size: 0.88rem;
  font-weight: 700;
  text-transform: none;
}
.ability {
  font-size: 0.82rem;
  font-weight: 600;
}
.hidden-label {
  font-size: 0.67rem;
  background: #e9eef5;
  padding: 2px 4px;
  border-radius: 4px;
  color: #526078;
}
@media (max-width: 420px) {
  .speaker {
    display: none;
  }
  .type {
    padding: 3px 6px;
  }
}
</style>
