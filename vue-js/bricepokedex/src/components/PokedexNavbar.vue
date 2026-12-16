<script setup lang="ts">
import { onMounted, onUnmounted, ref, useTemplateRef } from 'vue'
import type { IPagination } from '../Interfaces/IPagination'

import { useTeam, teamLimit } from '../composables/useTeam'
import GenerationSelect from './GenerationSelect.vue'
const anchor = useTemplateRef('navAnchor')
const pinned = ref(false)
const observer = new IntersectionObserver(([entry]) => {
  pinned.value = !!entry && entry.boundingClientRect.top < 0 && !entry.isIntersecting
})
onMounted(() => {
  if (anchor.value) observer.observe(anchor.value)
})
onUnmounted(() => observer.disconnect())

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

function changeDex(event: Event) {
  const select = event.target as HTMLSelectElement
  const selected = select.value
  select.value = props.dex
  emit('selectDex', selected)
}
</script>

<template>
  <div class="d-flex align-items-center justify-content-between flex-wrap gap-3 mb-4">
    <h2 class="mb-0 fw-bold">
      Pokémon <small>{{ count }}</small>
    </h2>
    <label class="dex-search">
      <img src="../assets/search.svg" width="20" height="20" alt="" />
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
  <div ref="navAnchor" class="nav-anchor" aria-hidden="true"></div>
  <nav :class="{ pinned }" aria-label="Pokédex navigation">
    <button
      v-if="page && !query.trim()"
      :disabled="busy || !page.previous"
      @click="emit('navigate', page.previous)"
    >
      ← Previous
    </button>
    <label class="dex-picker">
      <img src="../assets/pokeball.svg" width="22" height="22" alt="" />
      <select aria-label="Pokédex" :disabled="busy" :value="dex" @change="changeDex">
        <option value="">All Pokémon</option>
        <option v-for="choice in choices?.results" :key="choice.url" :value="choice.url">
          {{ choice.name.replaceAll('-', ' ') }}
        </option>
      </select>
    </label>
    <span v-if="page && !query.trim()" aria-live="polite"
      >{{ offset + (page.results.length ? 1 : 0) }}–{{ offset + page.results.length }} /
      {{ page.count }}</span
    >
    <span v-else-if="query.trim()" aria-live="polite">{{ count }} results</span>
    <button
      v-if="page && !query.trim()"
      :disabled="busy || !page.next"
      @click="emit('navigate', page.next)"
    >
      Next →
    </button>
  </nav>
</template>
