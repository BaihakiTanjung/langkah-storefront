<template>
  <!-- §3.6: satu pola untuk semua shelf. Hanya title/subtitle/viewAllTo/list yang
       berbeda per instance. Header hanya dirender kalau ada title DAN produk. -->
  <section v-if="products.length || pending" :class="!title ? '' : ''">
    <div v-if="title" class="mb-4 flex items-end justify-between gap-4">
      <div class="flex flex-col gap-0.5">
        <h2 class="text-[18px] font-bold leading-6 tracking-[-0.01em] text-text">{{ title }}</h2>
        <p v-if="subtitle" class="text-[12px] font-normal leading-4 text-muted">{{ subtitle }}</p>
      </div>
      <NuxtLink
        v-if="viewAllTo"
        :to="viewAllTo"
        class="whitespace-nowrap py-3 text-[12px] font-medium leading-4 text-subtle no-underline hover:text-text hover:underline hover:underline-offset-2"
      >Lihat semua</NuxtLink>
    </div>
    <ProductGrid :products="products" :pending="pending" hide-empty :skeletons="skeletons" />
  </section>
</template>

<script setup lang="ts">
import type { Product } from '~/types/api';

withDefaults(
  defineProps<{
    products: Product[];
    title?: string;
    subtitle?: string;
    viewAllTo?: string;
    pending?: boolean;
    skeletons?: number;
  }>(),
  { subtitle: '', viewAllTo: '', pending: false, skeletons: 6 },
);
</script>
