<script setup lang="ts">
import { computed, ref } from 'vue'
import type { IPokemon } from '../Interfaces/IPokemon'
import type { IAbilityInfo } from '../Interfaces/IProfile'
import { battleData, description, generations } from '../battle'
import { statRange } from '../utils/statCalculator'

const props = defineProps<{
  pokemon: IPokemon
  abilities: Record<string, IAbilityInfo>
  generation: number
  busy: boolean
}>()

const level = ref(50)
const data = computed(() => battleData(props.pokemon, props.generation))
const total = computed(() => data.value.stats.reduce((sum, row) => sum + row.value, 0))
const names: Record<string, string> = {
  hp: 'HP',
  'special-attack': 'Sp. Atk',
  'special-defense': 'Sp. Def',
}
</script>

<template>
  <div class="stack battle">
    <section class="card panel">
      <div class="panel-heading">
        <h3>Base stats</h3>
        <span class="label">Gen {{ generations[generation - 1] }}</span>
      </div>
      <div class="stat-table" :class="{ early: generation < 3 }">
        <div class="stat label">
          <span>Stat</span><span>Base</span><span></span>
          <select v-if="generation >= 3" aria-label="Level for stat ranges" v-model="level">
            <option :value="50">Lv. 50</option>
            <option :value="100">Lv. 100</option>
          </select>
        </div>
        <div class="stat" v-for="{ name, value } in data.stats" :key="name" :data-stat="name">
          <span>{{ names[name] ?? name }}</span><strong>{{ value }}</strong>
          <div class="track"><div :style="{ width: (value / 255) * 100 + '%' }"></div></div>
          <span v-if="generation >= 3" class="range">{{ statRange(name, value, level) }}</span>
        </div>
      </div>
      <div class="panel-heading">
        <span class="label">Base stat total</span><strong aria-live="polite">{{ total }}</strong>
      </div>
      <details v-if="generation >= 3">
        <summary>How ranges work</summary>
        <p class="note">
          Each range shows the minimum and maximum at level {{ level }}, including nature, IVs and
          EVs. A Pokémon cannot reach every maximum at once.
        </p>
      </details>
      <p v-else-if="generation === 1" class="note">
        Special covers both special attack and special defense.
      </p>
    </section>
    <section class="card panel">
      <div class="panel-heading">
        <h3>Abilities</h3>
        <span class="label">Gen {{ generations[generation - 1] }}</span>
      </div>
      <p v-if="generation < 3" class="note">Abilities were introduced in Generation III.</p>
      <div
        v-for="{ ability, is_hidden, slot } in data.abilities"
        :key="ability.name"
        class="ability"
      >
        <div class="panel-heading">
          <strong class="text-capitalize">{{ ability.name.replaceAll('-', ' ') }}</strong>
          <span class="label" :class="{ hidden: is_hidden }">{{
            is_hidden ? 'Hidden' : 'Slot ' + slot
          }}</span>
        </div>
        <p>
          {{
            description(abilities[ability.url], generation) ||
            (busy ? 'Loading…' : 'No description for this generation.')
          }}
        </p>
      </div>
    </section>
  </div>
</template>
