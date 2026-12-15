<script setup lang="ts">

import type {IPokemon} from "@/interfaces/IPokemon.ts";

const pokemons: IPokemon[] = [
  {
    id: 1,
    name: 'bulbasaur',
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
    sprites: [
      {
        other: {
          home: {
            front_default:
              'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/1.png',
          },
        },
      },
    ],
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
    sprites: [
      {
        other: {
          home: {
            front_default:
              'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/2.png',
          },
        },
      },
    ],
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
    sprites: [
      {
        other: {
          home: {
            front_default:
              'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/3.png',
          },
        },
      },
    ],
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
    sprites: [
      {
        other: {
          home: {
            front_default:
              'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/4.png',
          },
        },
      },
    ],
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
    sprites: [
      {
        other: {
          home: {
            front_default:
              'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/5.png',
          },
        },
      },
    ],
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
    sprites: [
      {
        other: {
          home: {
            front_default:
              'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/6.png',
          },
        },
      },
    ],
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
  <div class="row align-self-center">
    <div class="col-3"><img src="/images/Logo%20gaming%20futuriste%20YvoKedex.png" alt="Logo YvoKedex" class="img-fluid rounded"></div>
    <div class="col align-self-center"><h1 :style="{ color: 'green' }" class="h1 h-100">YvoKedex</h1></div>
  </div>
  <div class="row row-gap-3">
    <div v-for="pokemon in pokemons" :key="pokemon.id" class="col-3">
      <img :src="pokemon.sprites?.[0]?.other?.home?.front_default" class="card-img-top">
      <div class="card">
        <div class="card-body">
          <h5 class="card-title">{{ pokemon.name }}</h5>
          <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
