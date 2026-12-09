<template>
  <!-- §6 /produk: kolom 240px bergaris rambut di >=1024. Logika filter tidak
       disentuh — ini reskin, bukan refactor. -->
  <aside aria-label="Filter produk" class="flex flex-col gap-6 lg:border-r lg:border-border lg:pr-6">
    <div>
      <h2 class="mb-2 text-[13px] font-bold leading-[18px] text-text">Kategori</h2>
      <div class="flex flex-wrap gap-2">
        <NuxtLink
          v-for="l in categoryLinks"
          :key="l.to"
          :to="l.to"
          class="inline-flex h-11 items-center rounded-full border px-3 text-[12px] leading-4 no-underline transition-colors"
          :class="l.active
            ? 'border-text bg-text text-bg'
            : 'border-border bg-surface text-muted hover:border-text hover:text-text'"
        >{{ l.label }}</NuxtLink>
      </div>
    </div>

    <div>
      <h2 class="mb-2 text-[13px] font-bold leading-[18px] text-text">Rentang harga</h2>
      <FilterPrice
        :bounds="facets ? { min: facets.min_price, max: facets.max_price } : { min: 0, max: 0 }"
        :min="Number(active.min_price) || undefined"
        :max="Number(active.max_price) || undefined"
        @change="(lo, hi) => emit('range', lo, hi)"
      />
    </div>

    <FilterGroup
      :groups="groups"
      :active="active"
      @change="(k, v) => emit('change', k, v)"
    />

    <NuxtLink v-if="dirty" to="/produk" class="text-[12px] font-medium text-muted underline underline-offset-2 hover:text-text">
      Reset semua filter
    </NuxtLink>
  </aside>
</template>

<script setup lang="ts">
import type { Category, Facets } from '~/types/api';

const props = defineProps<{
  categories: Category[];
  facets: Facets | null;
  active: Record<string, string | null>;
}>();

const emit = defineEmits<{
  change: [key: string, value: string | null];
  range: [min: number | null, max: number | null];
}>();

const categoryLinks = computed(() => [
  { label: 'Semua', to: '/produk', active: !props.active.category },
  ...props.categories.map((c) => ({
    label: c.name,
    to: `/kategori/${c.slug}`,
    active: props.active.category === c.slug,
  })),
]);

const groups = computed(() => [
  {
    label: 'Ukuran',
    value: 'size',
    options: (props.facets?.sizes ?? []).map((s) => ({ value: s, label: s })),
  },
  {
    label: 'Warna',
    value: 'color',
    options: (props.facets?.colors ?? []).map((c) => ({ value: c, label: c })),
  },
  {
    label: 'Brand',
    value: 'brand',
    options: (props.facets?.brands ?? []).map((b) => ({ value: b, label: b })),
  },
]);

const dirty = computed(
  () => !!props.active.size || !!props.active.color || !!props.active.brand || !!props.active.min_price,
);
</script>
