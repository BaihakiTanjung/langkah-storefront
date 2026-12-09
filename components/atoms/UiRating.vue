<template>
  <span class="inline-flex items-center gap-1 text-sm text-muted" :aria-label="`Rating ${value} dari 5`">
    <UiIcon v-for="i in 5" :key="i" name="star" :class="i <= Math.round(value) ? 'text-warning' : 'text-border-strong'" />
    <span class="tabular-nums">{{ value.toFixed(1) }}</span>
  </span>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ value?: number }>(), { value: 5 });
</script>
