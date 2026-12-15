<script setup lang="ts">
import type { IPagination } from '../Interfaces/IPagination'

const props = defineProps<{
  dex: string
  choices?: IPagination
  page?: IPagination
  busy: boolean
  count: number | string
  offset: number
}>()
const shiny = defineModel<boolean>('shiny', { required: true })
const emit = defineEmits<{
  navigate: [url: string | null]
  selectDex: [url: string]
}>()

function changeDex(event: Event) {
  const select = event.target as HTMLSelectElement
  const selected = select.value
  select.value = props.dex
  emit('selectDex', selected)
}
</script>

<template>
  <div class="d-flex align-items-center justify-content-between mb-4">
    <div>
      <div class="label">
        <select aria-label="Pokédex" :disabled="busy" :value="dex" @change="changeDex">
          <option value="">All Pokémon</option>
          <option v-for="choice in choices?.results" :key="choice.url" :value="choice.url">
            {{ choice.name.replaceAll('-', ' ') }}
          </option>
        </select>
      </div>
      <h2 class="mb-0 fw-bold">
        Pokémon <small>{{ count }}</small>
      </h2>
    </div>
    <button type="button" :aria-pressed="shiny" @click="shiny = !shiny">
      <span aria-hidden="true">✦</span> Shiny
    </button>
  </div>
  <slot />
  <nav v-if="page" aria-label="Pokémon pages">
    <button :disabled="busy || !page.previous" @click="emit('navigate', page.previous)">
      ← Previous
    </button>
    <span aria-live="polite"
      >{{ offset + (page.results.length ? 1 : 0) }}–{{ offset + page.results.length }} /
      {{ page.count }}</span
    >
    <button :disabled="busy || !page.next" @click="emit('navigate', page.next)">Next →</button>
  </nav>
</template>
