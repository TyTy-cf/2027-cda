<script setup lang="ts">

import type {IType} from "@/interfaces/IType.ts";
import {ref} from "vue";
import {fetchUrl} from "@/services/utils.ts";

const { url } = defineProps<{
  url: string;
}>();

const refType = ref<IType>();

fetchUrl<IType>(url)
  .then((type: IType) => {
    if (type.id) {
      refType.value = type;
    }
  });

</script>

<template>

  <div v-if="refType">

<img  :src="refType.sprites['generation-ix'].champions.name_icon"
      :alt="refType.name"
>
  <p :title="refType.name">{{refType.name}}</p>
    </div>

</template>

<style scoped>

</style>
