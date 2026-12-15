<script setup lang="ts">
import type { IPokemon } from '../Interfaces/IPokemon'
import { games, generations } from '../battle'
import { computed, ref, watch } from 'vue'
const props = defineProps<{ pokemon: IPokemon; generation?: number }>()
const sprites = computed(() => {
  if (!props.generation) return
  const key = 'generation-' + generations[props.generation - 1]?.toLowerCase()
  const available = props.pokemon.sprites.versions?.[key]
  if (!available) return
  const preferred = games[props.generation] ?? []
  return [...preferred, ...Object.keys(available)]
    .filter((game) => game !== 'icons')
    .map((game) => available[game])
    .find((pair) => pair?.front_default)
})
const official = computed(() => props.pokemon.sprites.other['official-artwork'])
const normal = ref<string>()
const shiny = ref<string>()
watch(
  () => [sprites.value, official.value, props.generation] as const,
  ([sprites, art, generation]) => {
    normal.value = sprites?.front_default ?? art.front_default ?? undefined
    shiny.value =
      generation === 1 ? undefined : (sprites?.front_shiny ?? art.front_shiny ?? undefined)
  },
  { immediate: true },
)
</script>
<template>
  <div
    class="screen"
    :class="[
      pokemon.types[0],
      { 'white-background': generation === 1 || generation === 2, 'has-shiny': !!shiny },
    ]"
  >
    <span class="number">#{{ String(pokemon.id).padStart(3, '0') }}</span>
    <img
      @error="normal = official.front_default ?? undefined"
      class="default-sprite"
      :src="normal"
      :alt="pokemon.name"
    />
    <img
      @error="
        shiny = shiny === official.front_shiny ? undefined : (official.front_shiny ?? undefined)
      "
      v-if="shiny"
      class="shiny-sprite"
      :src="shiny"
      :alt="`Shiny ${pokemon.name}`"
    />
  </div>
  <div class="text-center p-2 pb-3 text-capitalize">
    <h3 class="mt-1">{{ pokemon.name }}</h3>
    <span v-for="type in pokemon.types" :key="type" class="type" :class="type">{{ type }}</span>
    <slot />
  </div>
</template>
