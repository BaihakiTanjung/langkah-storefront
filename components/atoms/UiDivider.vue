<template>
  <USeparator :label="label" :orientation="orientation" class="my-4" />
</template>

<script setup lang="ts">
withDefaults(defineProps<{ label?: string; orientation?: 'horizontal' | 'vertical' }>(), {
  orientation: 'horizontal',
});
</script>
