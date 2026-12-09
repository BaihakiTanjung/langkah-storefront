<template>
  <!-- §4.8. Badge semantik memakai resep h-5/10px, bukan UBadge default: skala
       v2 lebih rapat dan tiap varian sudah diukur kontrasnya. -->
  <span
    class="inline-flex h-5 items-center whitespace-nowrap rounded-sm px-1.5 text-[10px] font-semibold uppercase leading-none tracking-[0.06em]"
    :class="cls"
  >
    <slot />
  </span>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    color?: 'primary' | 'neutral' | 'success' | 'warning' | 'error' | 'info';
  }>(),
  { color: 'neutral' },
);

const cls = computed(
  () =>
    ({
      primary: 'bg-primary-soft text-primary',
      neutral: 'bg-surface-sunken text-text',
      success: 'bg-success-soft text-success',
      warning: 'bg-warning-soft text-warning',
      error: 'bg-error-soft text-error',
      info: 'bg-info-soft text-info',
    })[props.color],
);
</script>
