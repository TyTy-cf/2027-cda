<script setup lang="ts">
import { computed, ref } from 'vue';
import type { PokemonDetail } from './types/pokeapi';

const searchQuery = ref<string>('');
const capturedIds = ref<number[]>([]);

const pokemons = ref<PokemonDetail[]>([
  {
    id: 1,
    name: 'bulbasaur',
    height: 7,
    weight: 69,
    sprites: {
      front_default:
        'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png',
      front_shiny:
        'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/1.png',
      other: {
        'official-artwork': {
          front_default:
            'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png',
          front_shiny:
            'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/1.png',
        },
      },
    },
    types: [
      {
        slot: 1,
        type: { name: 'grass', url: 'https://pokeapi.co/api/v2/type/12/' },
      },
    ],
    stats: [
      {
        base_stat: 45,
        effort: 0,
        stat: { name: 'hp', url: 'https://pokeapi.co/api/v2/stat/1/' },
      },
    ],
  },
  {
    id: 4,
    name: 'charmander',
    height: 6,
    weight: 85,
    sprites: {
      front_default:
        'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png',
      front_shiny:
        'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/4.png',
      other: {
        'official-artwork': {
          front_default:
            'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png',
          front_shiny:
            'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/4.png',
        },
      },
    },
    types: [
      {
        slot: 1,
        type: { name: 'fire', url: 'https://pokeapi.co/api/v2/type/10/' },
      },
    ],
    stats: [
      {
        base_stat: 39,
        effort: 0,
        stat: { name: 'hp', url: 'https://pokeapi.co/api/v2/stat/1/' },
      },
    ],
  },
  {
    id: 7,
    name: 'squirtle',
    height: 5,
    weight: 90,
    sprites: {
      front_default:
        'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png',
      front_shiny:
        'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/7.png',
      other: {
        'official-artwork': {
          front_default:
            'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png',
          front_shiny:
            'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/7.png',
        },
      },
    },
    types: [
      {
        slot: 1,
        type: { name: 'water', url: 'https://pokeapi.co/api/v2/type/11/' },
      },
    ],
    stats: [
      {
        base_stat: 44,
        effort: 0,
        stat: { name: 'hp', url: 'https://pokeapi.co/api/v2/stat/1/' },
      },
    ],
  },
  {
    id: 25,
    name: 'pikachu',
    height: 4,
    weight: 60,
    sprites: {
      front_default:
        'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png',
      front_shiny:
        'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/25.png',
      other: {
        'official-artwork': {
          front_default:
            'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png',
          front_shiny:
            'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/25.png',
        },
      },
    },
    types: [
      {
        slot: 1,
        type: { name: 'electric', url: 'https://pokeapi.co/api/v2/type/13/' },
      },
    ],
    stats: [
      {
        base_stat: 35,
        effort: 0,
        stat: { name: 'hp', url: 'https://pokeapi.co/api/v2/stat/1/' },
      },
    ],
  },
  {
    id: 39,
    name: 'jigglypuff',
    height: 5,
    weight: 55,
    sprites: {
      front_default:
        'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/39.png',
      front_shiny:
        'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/39.png',
      other: {
        'official-artwork': {
          front_default:
            'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/39.png',
          front_shiny:
            'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/39.png',
        },
      },
    },
    types: [
      {
        slot: 1,
        type: { name: 'normal', url: 'https://pokeapi.co/api/v2/type/1/' },
      },
    ],
    stats: [
      {
        base_stat: 115,
        effort: 0,
        stat: { name: 'hp', url: 'https://pokeapi.co/api/v2/stat/1/' },
      },
    ],
  },
  {
    id: 94,
    name: 'gengar',
    height: 15,
    weight: 405,
    sprites: {
      front_default:
        'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/94.png',
      front_shiny:
        'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/shiny/94.png',
      other: {
        'official-artwork': {
          front_default:
            'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/94.png',
          front_shiny:
            'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/94.png',
        },
      },
    },
    types: [
      {
        slot: 1,
        type: { name: 'ghost', url: 'https://pokeapi.co/api/v2/type/8/' },
      },
    ],
    stats: [
      {
        base_stat: 60,
        effort: 0,
        stat: { name: 'hp', url: 'https://pokeapi.co/api/v2/stat/1/' },
      },
    ],
  },
]);

const filteredPokemons = computed<PokemonDetail[]>(() => {
  const term = searchQuery.value.trim().toLowerCase();
  if (!term) return pokemons.value;

  return pokemons.value.filter(
    (pokemon) =>
      pokemon.name.toLowerCase().includes(term) ||
      String(pokemon.id).includes(term),
  );
});

const hasCaptured = computed<boolean>(() => capturedIds.value.length > 0);

function isCaptured(id: number): boolean {
  return capturedIds.value.includes(id);
}

function getPokemonSprite(pokemon: PokemonDetail): string | null {
  if (isCaptured(pokemon.id) && pokemon.sprites.front_shiny) {
    return pokemon.sprites.front_shiny;
  }
  return pokemon.sprites.front_default;
}

function toggleCapture(id: number): void {
  if (isCaptured(id)) {
    capturedIds.value = capturedIds.value.filter((capturedId) => capturedId !== id);
  } else {
    capturedIds.value.push(id);
  }
}

function releaseAll(): void {
  capturedIds.value = [];
}
</script>

<template>
  <main class="pokedex-app">
    <header class="pokedex-header">
      <img
        src="/aureodex.jpeg"
        alt="Icône Pokédex"
        class="pokedex-logo"
        width="80"
        height="80"
      />
      <h1 class="pokedex-title">Aureodex, the Aureo's Pokédex</h1>
    </header>

    <section class="controls">
      <div class="search-box">
        <label for="search-input">Rechercher un Pokémon :</label>
        <input
          id="search-input"
          v-model="searchQuery"
          type="text"
          placeholder="Nom ou numéro..."
        />
        <p class="search-preview">Texte saisi : {{ searchQuery }}</p>
      </div>

      <div class="summary-bar">
        <span>
          Total de Pokémon : {{ filteredPokemons.length }} / {{ pokemons.length }}
        </span>
        <button type="button" :disabled="!hasCaptured" @click="releaseAll">
          Tout relâcher
        </button>
      </div>
    </section>

    <p v-if="filteredPokemons.length === 0" class="empty-message">
      Aucun Pokémon trouvé.
    </p>

    <ul v-else class="pokemon-grid">
      <li
        v-for="pokemon in filteredPokemons"
        :key="pokemon.id"
        class="pokemon-card"
        :class="{ 'is-captured': isCaptured(pokemon.id) }"
        @click="toggleCapture(pokemon.id)"
      >
        <span class="pokemon-number">
          #{{ String(pokemon.id).padStart(3, '0') }}
        </span>
        <img
          v-if="getPokemonSprite(pokemon)"
          :src="getPokemonSprite(pokemon) ?? ''"
          :alt="pokemon.name"
          width="96"
          height="96"
        />
        <strong class="pokemon-name">{{ pokemon.name }}</strong>
        <span class="capture-status">
          {{ isCaptured(pokemon.id) ? 'Capturé' : 'Sauvage' }}
        </span>
      </li>
    </ul>
  </main>
</template>

<style scoped>
.pokedex-app {
  max-width: 960px;
  margin: 0 auto;
  padding: 2rem 1rem;
  font-family: system-ui, -apple-system, sans-serif;
}

.pokedex-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.pokedex-logo {
  border-radius: 8px;
  object-fit: cover;
}

.pokedex-title {
  margin: 0;
  font-size: 2.25rem;
  font-weight: 800;
  color: #dc2626;
}

.controls {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.search-box {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.search-box input {
  max-width: 320px;
  padding: 0.5rem 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 1rem;
}

.search-preview {
  margin: 0;
  font-size: 0.9rem;
  color: #4b5563;
}

.summary-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 420px;
  gap: 1rem;
}

.summary-bar button {
  padding: 0.45rem 0.9rem;
  border: 1px solid #dc2626;
  border-radius: 8px;
  background-color: #dc2626;
  color: #fff;
  font-weight: 600;
  cursor: pointer;
}

.summary-bar button:disabled {
  border-color: #d1d5db;
  background-color: #f3f4f6;
  color: #9ca3af;
  cursor: not-allowed;
}

.empty-message {
  padding: 2rem;
  text-align: center;
  color: #6b7280;
}

.pokemon-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 1rem;
  padding: 0;
  list-style: none;
}

.pokemon-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  cursor: pointer;
  transition: border-color 0.2s, background-color 0.2s;
}

.pokemon-card.is-captured {
  border-color: #16a34a;
  background-color: #f0fdf4;
}

.pokemon-number {
  font-size: 0.85rem;
  color: #6b7280;
}

.pokemon-name {
  text-transform: capitalize;
}

.capture-status {
  font-size: 0.8rem;
  font-weight: 600;
}
</style>
