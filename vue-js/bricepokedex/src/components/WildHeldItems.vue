<script setup lang="ts">
import { computed } from 'vue'
import type { IHeldItem } from '../Interfaces/IItem'
import { games, generations } from '../battle'
import { itemLabel, sprite } from '../utils/items'
const props = defineProps<{ items: IHeldItem[]; generation: number }>()
const rows = computed(() =>
  props.items
    .map(({ item, version_details }) => ({
      name: item.name,
      games: version_details.filter(
        ({ version, rarity }) =>
          rarity > 0 &&
          games[props.generation]?.some((g) => ('-' + g + '-').includes('-' + version.name + '-')),
      ),
    }))
    .filter((row) => row.games.length),
)
</script>
<template>
  <section v-if="generation > 1" class="card panel mt-4">
    <div class="panel-heading">
      <h3>Wild held items</h3>
      <span class="label">Gen {{ generations[generation - 1] }}</span>
    </div>
    <p class="note" v-if="!rows.length">No wild held items recorded for this generation.</p>
    <div v-for="row in rows" :key="row.name" class="item-line">
      <img
        :src="sprite(row.name)"
        alt=""
        @error="($event.target as HTMLImageElement).hidden = true"
      />
      <strong>{{ itemLabel(row.name) }}</strong>
      <span v-for="game in row.games" :key="game.version.name"
        >{{ itemLabel(game.version.name) }} · {{ game.rarity }}%</span
      >
    </div>
  </section>
</template>
