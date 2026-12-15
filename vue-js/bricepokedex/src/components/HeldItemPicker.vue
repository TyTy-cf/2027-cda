<script setup lang="ts">
import { computed, ref, watch, nextTick } from 'vue'
import { api, request } from '../catalog'
import { games } from '../battle'
import { available, itemLabel, itemNames, sprite } from '../utils/items'
import type { IItem } from '../Interfaces/IItem'

const props = defineProps<{ generation: number }>()
const item = defineModel<string>({ required: true })
const query = ref('')
const search = ref<HTMLInputElement>()
const toggle = ref<HTMLButtonElement>()
const open = ref(false)
const info = ref<IItem>()
const failed = ref(false)
const matches = computed(() => {
  const term = query.value.toLowerCase().replace(/[^a-z0-9]/g, '')
  return itemNames.filter(
    (name) => available(name, props.generation) && name.replaceAll('-', '').includes(term),
  )
})
const description = computed(() => {
  const data = info.value
  if (!data) return ''
  const text = data.flavor_text_entries.find(
    (e) => e.language.name === 'en' && games[props.generation]?.includes(e.version_group.name),
  )?.text
  const effect = data.effect_entries.find((e) => e.language.name === 'en')?.short_effect
  return (text || effect || 'No English description available.').replace(/\s+/g, ' ')
})
watch(
  item,
  async (name, _, onCleanup) => {
    info.value = undefined
    failed.value = false
    if (!name || !itemNames.includes(name)) return
    const controller = new AbortController()
    onCleanup(() => controller.abort())
    try {
      const result = await request<IItem>(
        api + 'item/' + name + '/',
        AbortSignal.any([controller.signal, AbortSignal.timeout(10000)]),
      )
      if (!controller.signal.aborted) info.value = result
    } catch {
      if (!controller.signal.aborted) failed.value = true
    }
  },
  { immediate: true },
)

async function browse() {
  open.value = !open.value
  query.value = ''
  await nextTick()
  if (open.value) search.value?.focus()
}
function close() {
  open.value = false
  toggle.value?.focus()
}
function choose(name: string) {
  item.value = name
  close()
}
</script>
<template>
  <div class="held-picker" @keydown.esc="close">
    <div class="item-line">
      <span class="label">Held item</span>
      <button type="button" ref="toggle" :aria-expanded="open" @click="browse">
        <img
          v-if="item"
          :key="item"
          :src="sprite(item)"
          alt=""
          @error="($event.target as HTMLImageElement).hidden = true"
        />
        {{ item ? itemLabel(item) : 'Choose item' }} <span aria-hidden="true">▾</span>
      </button>
      <button v-if="item" type="button" @click="choose('')">Unequip</button>
      <p v-if="item" class="note" role="status">
        {{ failed ? 'Item description unavailable.' : description || 'Loading effect…' }}
      </p>
    </div>
    <div v-if="open" class="item-menu">
      <input
        type="search"
        ref="search"
        aria-label="Search held items"
        placeholder="Search held items"
        v-model="query"
        @keydown.enter.prevent="matches[0] && choose(matches[0])"
      />
      <div class="item-list">
        <button
          v-for="name in matches"
          :key="name"
          type="button"
          :aria-pressed="item === name"
          @click="choose(name)"
        >
          <img
            loading="lazy"
            :src="sprite(name)"
            alt=""
            @error="($event.target as HTMLImageElement).hidden = true"
          />
          {{ itemLabel(name) }}
        </button>
      </div>
      <p v-if="!matches.length" class="note">No matching held items in this generation.</p>
    </div>
  </div>
</template>
