<template>
  <!-- Badge generik (glyph + label), bukan replika badge resmi Apple/Google.
       Aplikasi belum ada → span non-interaktif, bukan <a href="#">. -->
  <span
    class="inline-flex h-10 items-center gap-2 rounded-lg bg-[#111111] px-3 text-white opacity-60"
    :aria-label="label"
    aria-disabled="true"
    role="img"
  >
    <svg viewBox="0 0 24 24" class="size-5 shrink-0" fill="currentColor" aria-hidden="true" focusable="false">
      <path v-if="variant === 'apple'" d="M16.4 12.9c0-2.2 1.8-3.3 1.9-3.4-1-1.5-2.6-1.7-3.2-1.7-1.4-.1-2.6.8-3.3.8s-1.8-.8-2.9-.8c-1.5 0-2.9.9-3.7 2.2-1.6 2.7-.4 6.8 1.1 9 .7 1.1 1.6 2.3 2.8 2.2 1.1 0 1.5-.7 2.9-.7s1.7.7 2.9.7 2-1.1 2.7-2.2c.8-1.2 1.2-2.4 1.2-2.5-.1 0-2.4-.9-2.4-3.6zM14.3 5.9c.6-.8 1-1.8.9-2.9-.9.1-2 .6-2.7 1.4-.6.7-1 1.8-.9 2.8 1 .1 2-.5 2.7-1.3z" />
      <path v-else d="M7.2 3.6v16.8l13.6-8.4z" />
    </svg>
    <span class="flex flex-col leading-tight">
      <span class="text-[9px] uppercase tracking-[0.08em]">{{ variant === 'apple' ? 'Unduh di' : 'Dapatkan di' }}</span>
      <span class="text-[13px] font-semibold">{{ label }}</span>
    </span>
  </span>
</template>

<script setup lang="ts">
const props = defineProps<{ variant: 'apple' | 'google' }>();

const label = computed(() => (props.variant === 'apple' ? 'App Store' : 'Google Play'));
</script>
