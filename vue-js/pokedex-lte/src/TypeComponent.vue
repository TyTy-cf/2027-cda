<script setup lang="ts">  


import {ref} from "vue";
import { fetchUrl } from "@/services/utils.ts";
import type {IType} from "@/interfaces/IType.ts";
import PokeballSpinner from "./PokeballSpinner.vue";

const { url } = defineProps<{
  url: string;
}>();

const type = ref<IType>();

fetchUrl<IType>(url).then((result: IType) => {
  type.value = result;
});


</script>

<template>

    <img v-if="type" 
        :src="type.sprites['generation-ix'].champions.name_icon"
        :alt="type.name">

</template>

<style scoped>

img {
    margin: 0.5rem;
}
</style>