<script setup lang="ts">
import { computed } from 'vue'
import { api, limit } from '../catalog'
import { generations } from '../battle'
import type { IPagination } from '../Interfaces/IPagination'

import { useTeam, teamLimit } from '../composables/useTeam'
import GenerationSelect from './GenerationSelect.vue'
const { team } = useTeam()
const query = defineModel<string>('query', { required: true })
const generation = defineModel<number>('generation', { required: true })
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

const currentPage = computed(() => Math.floor(props.offset / limit) + 1)
const pages = computed(() => {
  const total = Math.ceil((props.page?.count ?? 0) / limit)
  const first = Math.max(1, Math.min(currentPage.value - 4, total - 8))
  return Array.from({ length: Math.min(9, total) }, (_, i) => first + i)
})

function goToPage(number: number) {
  if (number <= generations.length) generation.value = number
  if (number === currentPage.value) return
  const url = new URL(props.dex || api + 'pokemon')
  url.searchParams.set('offset', String((number - 1) * limit))
  url.searchParams.set('limit', String(limit))
  emit('navigate', url.href)
}

function changeDex(event: Event) {
  const select = event.target as HTMLSelectElement
  const selected = select.value
  select.value = props.dex
  emit('selectDex', selected)
}
</script>

<template>
  <div class="d-flex align-items-center justify-content-between flex-wrap gap-3 mb-4">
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
    <label class="dex-search">
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        aria-hidden="true"
      >
        <circle cx="10" cy="10" r="7" />
        <path d="m15 15 6 6" />
      </svg>
      <input
        type="search"
        v-model="query"
        placeholder="Search by name or number"
        aria-label="Search Pokémon by name or number"
        @keydown.esc="query = ''"
      />
    </label>
    <div class="d-flex flex-wrap align-items-center gap-2 ms-auto">
      <a class="team-link" href="#/team">My Team · {{ team.length }}/{{ teamLimit }}</a>
      <GenerationSelect artwork v-model="generation" />
      <button
        type="button"
        :disabled="generation === 1"
        :aria-pressed="!(generation === 1) && shiny"
        @click="shiny = !shiny"
      >
        <span aria-hidden="true">✦</span> Shiny
      </button>
    </div>
  </div>
  <slot />
  <nav v-if="page && !query.trim()" aria-label="Pokémon pages">
    <button :disabled="busy || !page.previous" @click="emit('navigate', page.previous)">
      ← Previous
    </button>
    <div v-if="pages.length > 1" class="page-buttons">
      <button
        v-for="number in pages"
        :key="number"
        :disabled="busy"
        :aria-label="'Page ' + number"
        :aria-current="number === currentPage ? 'page' : undefined"
        @click="goToPage(number)"
      >
        {{ number }}
      </button>
    </div>
    <span aria-live="polite"
      >{{ offset + (page.results.length ? 1 : 0) }}–{{ offset + page.results.length }} /
      {{ page.count }}</span
    >
    <button :disabled="busy || !page.next" @click="emit('navigate', page.next)">Next →</button>
  </nav>
</template>
