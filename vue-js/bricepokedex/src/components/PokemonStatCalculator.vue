<script setup lang="ts">
import { computed, toRef } from 'vue'
import { generations } from '../battle'
import { presets, useStatCalculator } from '../composables/useStatCalculator'
import { budget, natures, statLabels } from '../utils/statCalculator'
import type { IPokemon } from '../Interfaces/IPokemon'
import type { Build } from '../composables/useTeam'
import StatInput from './StatInput.vue'
const props = defineProps<{
  pokemon: IPokemon
  generation: number
  build: Build
  compact?: boolean
}>()
const { level, nature, ivs, evs, rows, used, cap, yieldText, preset, reset } = useStatCalculator(
  props.pokemon,
  toRef(props, 'generation'),
  props.build,
)
const highest = computed(() => Math.max(...rows.value.map((row) => row.final)))
function adjustSlider(event: Event, name: string, max: number) {
  const input = event.target as HTMLInputElement
  input.value = String(Math.min(max, input.valueAsNumber))
  evs.value[name] = input.valueAsNumber
}
</script>

<template>
  <section class="panel calculator" :class="{ 'card mt-4': !compact }" aria-label="Stat calculator">
    <div class="panel-heading">
      <h3>{{ compact ? 'Stats' : 'Stat calculator' }}</h3>
      <slot />
      <span class="label">Gen {{ generations[generation - 1] }}</span>
    </div>
    <p v-if="generation < 3" class="note">
      Select Generation III or later to calculate stats with Natures, IVs and EVs. Generations I and
      II use DVs and Stat Experience.
    </p>
    <template v-else>
      <div class="controls">
        <label
          >Level
          <StatInput label="Level" :min="1" :max="100" :value="level" @change="level = $event"
        /></label>
        <label
          >Nature
          <select v-model="nature" aria-label="Nature">
            <option v-for="n in natures" :key="n.name" :value="n.name">
              {{ n.name }} ·
              {{
                n.up && n.down ? '↑ ' + statLabels[n.up] + ' ↓ ' + statLabels[n.down] : 'Neutral'
              }}
            </option>
          </select>
        </label>
        <div class="budget">
          <div>
            <strong>EVs {{ used }} / {{ budget }}</strong
            ><span aria-live="polite">{{ budget - used }} left</span>
          </div>
          <progress :max="budget" :value="used" aria-label="EVs allocated"></progress>
        </div>
      </div>
      <div>
        <div class="allocation label">
          <span>Stat</span><span>Base</span><span>IV</span><span>EV</span><span>Final</span>
        </div>
        <div
          v-for="row in rows"
          :key="row.name"
          class="allocation"
          :class="{ boost: row.modifier > 0, drop: row.modifier < 0 }"
        >
          <strong
            >{{ row.label }} {{ row.modifier > 0 ? '↑' : row.modifier < 0 ? '↓' : '' }}</strong
          >
          <span>{{ row.base }}</span>
          <StatInput
            :label="row.label + ' IV'"
            :max="31"
            :value="row.iv"
            @change="ivs[row.name] = $event"
          />
          <div class="training">
            <StatInput
              :label="row.label + ' EV'"
              :max="row.maxEv"
              :value="row.ev"
              @change="evs[row.name] = $event"
            />
            <input
              type="range"
              min="0"
              :max="cap"
              :aria-label="row.label + ' EV slider'"
              :value="row.ev"
              @input="adjustSlider($event, row.name, row.maxEv)"
            />
          </div>
          <div class="result">
            <div class="meter">
              <div :style="{ width: (row.final / highest) * 100 + '%' }"></div>
            </div>
            <output>{{ row.final }}</output>
          </div>
        </div>
      </div>
      <div v-if="!compact" class="controls">
        <span class="label">EV presets</span>
        <button v-for="(_, key) in presets" :key="key" @click="preset(key)">{{ key }}</button>
        <button @click="ivs = {}">Max IVs</button>
        <button @click="reset">Reset</button>
      </div>
      <p v-if="!compact" class="note">
        IVs range from 0 to 31. Each stat accepts up to {{ cap }} EVs. Nature arrows show a 10%
        increase or decrease.
      </p>
      <p class="note" v-if="yieldText && !compact">
        <strong>EV yield when defeated</strong> · {{ yieldText }} (current games)
      </p>
    </template>
  </section>
</template>
