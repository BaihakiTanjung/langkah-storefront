<template>
  <div class="flex flex-wrap gap-2" role="group" aria-label="Pilih warna">
    <UButton
      v-for="c in colors"
      :key="c"
      :aria-pressed="modelValue === c"
      :variant="modelValue === c ? 'solid' : 'outline'"
      :color="modelValue === c ? 'primary' : 'neutral'"
      size="sm"
      class="rounded-full"
      @click="emit('update:modelValue', c)"
    >
      {{ c }}
    </UButton>
  </div>
</template>

<script setup lang="ts">
defineProps<{ colors: string[]; modelValue: string | null }>();
const emit = defineEmits<{ 'update:modelValue': [string] }>();
</script>
