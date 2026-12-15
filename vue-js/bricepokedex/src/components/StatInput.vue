<script setup lang="ts">
const props = defineProps<{ label: string; value: number; min?: number; max: number }>()
const emit = defineEmits<{ change: [value: number] }>()

function update(event: Event) {
  const input = event.target as HTMLInputElement
  if (input.value === '') return
  const min = props.min ?? 0
  const value = Math.max(min, Math.min(props.max, Math.trunc(input.valueAsNumber || 0)))
  if (input.valueAsNumber !== value) input.value = String(value)
  emit('change', value)
}
function restore(event: Event) {
  const input = event.target as HTMLInputElement
  input.value = String(props.value)
}
</script>
<template>
  <input
    type="number"
    inputmode="numeric"
    :aria-label="label"
    :value="value"
    :min="min ?? 0"
    :max="max"
    @input="update"
    @blur="restore"
  />
</template>
