<script setup lang="ts">

import {ref} from "vue";
import {capitalize, fetchUrl} from "@/services/utils.ts";
import type {IAbility} from "@/interfaces/IAbility.ts";

const { url, isHidden } = defineProps<{
  url: string;
  isHidden: boolean;
}>();

const displayDescription = ref(false);

const refAbility = ref<IAbility>();

fetchUrl<IAbility>(url)
  .then((ability: IAbility) => {
    if (ability.id) {
      refAbility.value = ability;
    }
  });

</script>

<template>

  <div class="card" v-if="refAbility">
    <div class="card-header">
      <p class="fw-bold m-0"
         @click="displayDescription = !displayDescription">
        {{ capitalize(refAbility.name) }}
        <span v-if="isHidden" class="fst-italic fw-light">Talent caché</span>
      </p>
    </div>
    <div class="card-body"  v-if="displayDescription" >
      <p class="text-muted">
        {{ refAbility.effect_entries[0]?.effect }}
      </p>
    </div>
  </div>

</template>

<style scoped>

</style>
