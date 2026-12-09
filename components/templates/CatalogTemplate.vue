<template>
  <div class="container-langkah py-6">
    <Breadcrumbs :crumbs="crumbs" />
    <header class="mt-4 flex flex-wrap items-end justify-between gap-3">
      <div class="flex flex-col gap-0.5">
        <h1 class="text-[22px] font-bold leading-7 tracking-[-0.02em] text-text">{{ title }}</h1>
        <p v-if="description" class="max-w-prose text-[12px] leading-4 text-muted">{{ description }}</p>
      </div>
      <p v-if="total !== undefined" class="text-[12px] text-muted tabular-nums" role="status">
        {{ total }} produk
      </p>
    </header>

    <div class="mt-6 grid gap-6 lg:grid-cols-[240px_1fr]">
      <FilterSidebar
        :categories="categories"
        :facets="facets"
        :active="active"
        @change="(k, v) => emit('filter', k, v)"
        @range="(lo, hi) => emit('range', lo, hi)"
      />

      <div>
        <div class="mb-4 flex flex-wrap items-center justify-between gap-2">
          <slot name="toolbar" />
          <USelect
            :model-value="sort"
            :items="sortOptions"
            size="sm"
            aria-label="Urutkan produk"
            class="min-w-[160px]"
            :ui="{ base: 'h-10 rounded-lg border border-border-input' }"
            @update:model-value="(v) => emit('sort', String(v))"
          />
        </div>
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Category, Facets } from '~/types/api';

defineProps<{
  title: string;
  description?: string;
  crumbs: { label: string; to: string }[];
  categories: Category[];
  facets: Facets | null;
  active: Record<string, string | null>;
  sort: string;
  total?: number;
}>();

const emit = defineEmits<{
  filter: [key: string, value: string | null];
  range: [min: number | null, max: number | null];
  sort: [value: string];
}>();

const sortOptions = [
  { label: 'Terbaru', value: 'newest' },
  { label: 'Harga terendah', value: 'price_asc' },
  { label: 'Harga tertinggi', value: 'price_desc' },
];
</script>
