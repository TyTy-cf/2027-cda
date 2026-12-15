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

export const samples: IPokemon[] = [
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
