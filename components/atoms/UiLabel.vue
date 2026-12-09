<template>
  <label :for="for" class="text-[13px] font-medium leading-[18px] text-text">
    <slot />
    <span v-if="hint" class="text-[12px] font-normal text-muted"><slot name="hint" /></span>
  </label>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ for?: string; hint?: boolean }>(), { hint: false });
</script>
