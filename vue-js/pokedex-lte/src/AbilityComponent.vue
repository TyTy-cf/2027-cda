<script setup lang="ts">  


import {ref} from "vue";
import { fetchUrl } from "@/services/utils.ts";
import type { IAbility } from "@/interfaces/IAbility";

const { url } = defineProps<{
  url: string;
}>();

const ability = ref<IAbility | null>(null);

fetchUrl<IAbility>(url).then((result: IAbility) => {
  ability.value = result;
});


</script>

<template>

  <p v-if="ability">{{ ability.name }}</p>

</template>

<style scoped>

img {
    margin: 0.5rem;
}

p {
    margin: 0.5rem 0;
}
</style>