<script setup lang="ts">
import { generations } from '../battle'
defineProps<{ minimum?: number; artwork?: boolean }>()
const generation = defineModel<number>({ required: true })
const options = generations.map((_, i) => i + 1).reverse()
</script>

<template>
  <select
    class="generation-select"
    v-model="generation"
    :aria-label="artwork ? 'Artwork generation' : 'Generation'"
  >
    <option v-if="artwork" :value="0">Official artwork</option>
    <option v-for="gen in options.filter((n) => n >= (minimum ?? 1))" :key="gen" :value="gen">
      Gen {{ generations[gen - 1] }}
    </option>
  </select>
</template>
