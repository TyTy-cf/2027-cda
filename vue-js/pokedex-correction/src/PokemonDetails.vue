<script setup lang="ts">
import { ref, watch } from 'vue'
import { fetchData } from '@/utils/fetchData'
import { fetchTypeData } from '@/utils/fetchTypeData'

import type { IPokemon } from '@/interfaces/IPokemon'

const props = defineProps<{ pokemonId: number }>()
const emit = defineEmits<{
  (e: 'close-details'): void
}>()

const statLabels: Record<string, string> = {
  hp: 'HP',
  attack: 'ATK',
  defense: 'DEF',
  'special-attack': 'SPA',
  'special-defense': 'SPD',
  speed: 'SPE',
}

const loading = ref(false)
const pokemon = ref<IPokemon | null>(null)
const typeIcons = ref<Record<string, string | null>>({})
const error = ref('')

async function fetchPokemonData(id: number) {
  loading.value = true
  error.value = ''
  pokemon.value = null

  try {
    pokemon.value = await fetchData<IPokemon>(`https://pokeapi.co/api/v2/pokemon/${id}`)
    for (const { type } of pokemon.value.types) {
      fetchTypeDetails(type.url)
    }
  } catch (reason) {
    error.value = 'Impossible de charger les détails du Pokémon.'
    console.error(reason)
  } finally {
    loading.value = false
  }
}

async function fetchTypeDetails(url: string) {
  if (url in typeIcons.value) return

  try {
    const data = await fetchTypeData(url)
    typeIcons.value[url] = data.sprites['generation-ix']['scarlet-violet'].name_icon
  } catch (reason) {
    console.error(reason)
  }
}

watch(() => props.pokemonId, fetchPokemonData, { immediate: true })
</script>

<template>
  <button type="button" class="btn btn-secondary mb-3" @click="emit('close-details')">
    Retour
  </button>
  <p v-if="loading" role="status">Chargement…</p>
  <p v-else-if="error" role="alert">{{ error }}</p>
  <article v-else-if="pokemon" class="card pokemon-details mx-auto overflow-hidden shadow-sm">
    <div class="row g-0">
      <div class="col-md-5 d-flex align-items-center justify-content-center bg-light p-3">
        <img
          :src="
            pokemon.sprites.other['official-artwork'].front_default ??
            pokemon.sprites.front_default ??
            undefined
          "
          class="img-fluid"
          :alt="pokemon.name"
        />
      </div>
      <div class="col-md-7 align-self-top p-3 p-lg-4">
        <small class="text-body-secondary">#{{ String(pokemon.id).padStart(3, '0') }}</small>
        <h2 class="text-capitalize fw-bold">{{ pokemon.name }}</h2>
        <p class="text-body-secondary">
          Taille {{ pokemon.height / 10 }} m · Poids {{ pokemon.weight / 10 }} kg
        </p>
        <table class="table table-sm table-bordered text-center mb-0">
          <thead class="table-light">
            <tr>
              <th v-for="{ stat } in pokemon.stats" :key="stat.name" scope="col" :title="stat.name">
                {{ statLabels[stat.name] ?? stat.name }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td v-for="entry in pokemon.stats" :key="entry.stat.name">{{ entry.base_stat }}</td>
            </tr>
          </tbody>
        </table>
        <div>
          <p class="mt-3 mb-1 fw-bold">Types</p>
          <ul class="list-inline mb-3">
            <li v-for="{ type, slot } in pokemon.types" :key="slot" class="list-inline-item">
              <img
                v-if="typeIcons[type.url]"
                :src="typeIcons[type.url] ?? undefined"
                :alt="type.name"
                height="24"
              />
              <span v-else class="badge text-bg-light text-capitalize">{{ type.name }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </article>
</template>

<style scoped>
.pokemon-details {
  max-width: 52rem;
}

img {
  max-height: 18rem;
  object-fit: contain;
}
</style>
