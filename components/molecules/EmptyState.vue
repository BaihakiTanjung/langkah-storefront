<template>
  <div class="flex flex-col items-center gap-3 rounded-xl border border-border px-6 py-12 text-center">
    <UiIcon :name="icon" class="size-6 text-subtle" />
    <p class="font-display text-lg font-bold text-text">{{ title }}</p>
    <p class="max-w-sm text-[13px] text-muted">{{ description }}</p>
    <NuxtLink
      v-if="to"
      :to="to"
      class="mt-1 inline-flex h-11 items-center rounded-md bg-text px-5 text-[12px] font-bold uppercase tracking-[0.06em] text-bg no-underline hover:bg-text"
    >{{ action ?? 'Mulai belanja' }}</NuxtLink>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string;
    description: string;
    icon?: 'cart' | 'search' | 'truck';
    to?: string;
    action?: string;
  }>(),
  { icon: 'cart' },
);
</script>
