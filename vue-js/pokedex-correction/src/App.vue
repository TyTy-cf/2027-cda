<script lang="ts">
import { defineComponent } from 'vue'
import HomeView from './HomeView.vue'

export default defineComponent({
  name: 'App',
  components: { HomeView },
})
</script>

<template>
  <HomeView />
</template>

<style scoped></style>
