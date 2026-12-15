<script setup lang="ts">
import {
  computed,
  nextTick,
  onUnmounted,
  onMounted,
  ref,
  shallowRef,
  watch,
  type ObjectDirective,
} from 'vue'
import type { IPagination } from './Interfaces/IPagination'
import type { IPokemon } from './Interfaces/IPokemon'
import {
  api,
  isNational,
  pageNumber,
  pageUrl,
  loadIndex,
  loadPage,
  loadPokemon,
  request,
} from './catalog'
import { provideTeam } from './composables/useTeam'
import MyTeam from './components/MyTeam.vue'
import PokemonDetails from './components/PokemonDetails.vue'
import PokemonCard from './components/PokemonCard.vue'
import PokedexNavbar from './components/PokedexNavbar.vue'
import { samples } from './samples'

provideTeam()

const artworkGeneration = ref(0)
const shiny = ref(false)
const first = pageUrl('', 1)
const dex = ref('')
const choices = shallowRef<IPagination>()
const page = shallowRef<IPagination>()
const offset = ref(0)
const busy = ref(false)
const failed = ref<{ url: string; selected: string }>()
const details = ref<Record<string, IPokemon | null>>({})
const query = ref('')
const searching = computed(() => query.value.trim().length > 0)
const searchIndex = shallowRef<IPagination>()
const searchError = ref(false)
const retrySearch = ref(0)
watch([searching, page, retrySearch], async ([active, current], _, onCleanup) => {
  if (!active || !current || searchIndex.value || current.count <= current.results.length) return
  let cancelled = false
  onCleanup(() => {
    cancelled = true
  })
  searchError.value = false
  try {
    const index = await loadIndex(dex.value)
    if (!cancelled) searchIndex.value = index
  } catch {
    if (!cancelled) searchError.value = true
  }
})
const indexing = computed(
  () =>
    searching.value &&
    page.value &&
    page.value.count > page.value.results.length &&
    !searchIndex.value &&
    !searchError.value,
)
const cards = computed(() => {
  const term = query.value.trim().toLowerCase()
  const number = term.match(/^#?(\d+)$/)?.[1]
  function matches(name: string, id: number) {
    return number ? id === Number(number) : name.includes(term.replace(/\s+/g, '-'))
  }
  if (!page.value)
    return samples
      .filter((p) => matches(p.name, p.id))
      .map((pokemon) => ({ name: pokemon.name, url: '', pokemon }))
  const source = searching.value && searchIndex.value ? searchIndex.value : page.value
  return source.results
    .filter(
      ({ name, url }) => !term || matches(name, Number(url.split('/').filter(Boolean).at(-1))),
    )
    .map(({ name, url }) => ({ name, url, pokemon: details.value[url] }))
})
let controller = new AbortController()

async function navigate(url: string | null, selected = dex.value) {
  if (!url || busy.value) return
  busy.value = true
  failed.value = undefined
  try {
    const result = await loadPage(selected, url)
    controller.abort()
    controller = new AbortController()
    details.value = {}
    if (selected !== dex.value) searchIndex.value = undefined
    searchError.value = false
    const changingPage = !!page.value && dex.value === selected
    page.value = result
    offset.value = Number(new URL(url).searchParams.get('offset'))
    if (isNational(selected) && changingPage)
      artworkGeneration.value = pageNumber(selected, offset.value)
    dex.value = selected
    window.scrollTo(0, 0)
  } catch {
    failed.value = { url, selected }
  } finally {
    busy.value = false
  }
}

async function fetchCard(url: string) {
  const signal = controller.signal
  delete details.value[url]
  try {
    const pokemon = await loadPokemon(url, AbortSignal.any([signal, AbortSignal.timeout(15000)]))
    if (!signal.aborted) details.value[url] = pokemon
  } catch {
    if (!signal.aborted) details.value[url] = null
  }
}

const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting || !entry.target.isConnected) continue
      observer.unobserve(entry.target)
      const url = entry.target.getAttribute('data-url')
      if (url && !(url in details.value)) fetchCard(url)
    }
  },
  { rootMargin: '250px' },
)
const vObserve: ObjectDirective = {
  mounted(el) {
    observer.observe(el)
  },
  unmounted(el) {
    observer.unobserve(el)
  },
}

async function loadChoices() {
  choices.value = await request<IPagination>(api + 'pokedex?limit=100').catch(() => undefined)
}
const showingTeam = ref(false)
const selectedId = ref(0)
const selected = shallowRef<IPokemon | null>()
let listScroll = 0
let visitedList = false

async function showRoute() {
  const id = Number(location.hash.match(/^#\/pokemon\/(\d+)$/)?.[1] ?? 0)
  const teamRoute = location.hash === '#/team'
  if ((teamRoute || id) && !selectedId.value && !showingTeam.value) listScroll = window.scrollY
  showingTeam.value = teamRoute
  selectedId.value = id
  if (teamRoute) {
    shiny.value = false
    await nextTick()
    window.scrollTo(0, 0)
    return
  }
  if (!id) {
    if (!visitedList) {
      visitedList = true
      loadChoices()
      navigate(first)
    }
    await nextTick()
    window.scrollTo(0, listScroll)
    return
  }

  selected.value = page.value
    ? cards.value.find((card) => card.pokemon?.id === id)?.pokemon
    : undefined
  await nextTick()
  window.scrollTo(0, 0)
  if (selected.value) return
  try {
    const pokemon = await loadPokemon(api + 'pokemon/' + id + '/', AbortSignal.timeout(15000))
    if (selectedId.value === id) selected.value = pokemon
  } catch {
    if (selectedId.value === id) selected.value = samples.find((p) => p.id === id) ?? null
  }
}

function backToList() {
  location.hash = '/'
}

onMounted(() => {
  history.scrollRestoration = 'manual'
  window.addEventListener('hashchange', showRoute)
  showRoute()
})
onUnmounted(() => {
  window.removeEventListener('hashchange', showRoute)
  history.scrollRestoration = 'auto'
  observer.disconnect()
  controller.abort()
})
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
      <PokemonDetails
        v-if="selectedId"
        v-model:shiny="shiny"
        :pokemon="selected"
        @back="backToList"
        @retry="showRoute"
      />
      <MyTeam v-if="showingTeam" />
      <div v-show="!selectedId && !showingTeam">
        <PokedexNavbar
          v-model:query="query"
          v-model:generation="artworkGeneration"
          v-model:shiny="shiny"
          :dex="dex"
          :choices="choices"
          :page="page"
          :busy="busy"
          :count="
            searching
              ? indexing
                ? '…'
                : cards.length
              : (page?.count ?? (failed ? samples.length : '…'))
          "
          :offset="offset"
          @navigate="navigate"
          @select-dex="(selected) => navigate(selected || first, selected)"
        >
          <button v-if="!choices && !busy" class="mb-3" @click="loadChoices">
            Retry Pokédex list
          </button>
          <p v-if="busy" role="status">Loading Pokémon…</p>
          <div v-if="failed" role="alert" class="alert alert-warning">
            Could not load this page.
            {{ page ? 'Showing the current page.' : 'Showing sample Pokémon.' }}
            <button @click="navigate(failed.url, failed.selected)">Retry</button>
          </div>
        </PokedexNavbar>
        <p v-if="indexing" role="status">Searching the full Pokédex…</p>
        <p v-if="searching && searchError" role="alert">
          Searching this page only. <button @click="retrySearch++">Retry full search</button>
        </p>
        <p v-if="!indexing && !busy && (page || failed) && !cards.length" role="status">
          No Pokémon found. <button v-if="searching" @click="query = ''">Clear search</button>
        </p>
        <div v-if="page || failed" class="row g-3">
          <div
            v-for="{ name, url, pokemon } in cards"
            :key="(dex || 'all') + offset + name"
            v-observe
            :data-url="url"
            class="col-6 col-md-4 col-xl-2"
          >
            <PokemonCard
              :generation="artworkGeneration"
              :name="name"
              :pokemon="pokemon"
              @retry="fetchCard(url)"
            />
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<style src="./style/index.css"></style>
