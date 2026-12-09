<template>
  <div>
    <!-- §3.6: lg=4, xl=6. Enkode keputusan §2 (1024 sengaja 4 kolom, bukan 6). -->
    <ul
      v-if="pending"
      class="m-0 grid list-none grid-cols-2 gap-x-[var(--grid-gap)] gap-y-[var(--shelf-row-gap)] p-0 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6"
    >
      <li v-for="i in skeletons" :key="i"><ProductCardSkeleton /></li>
    </ul>

    <ul
      v-else-if="products.length"
      class="m-0 grid list-none grid-cols-2 gap-x-[var(--grid-gap)] gap-y-[var(--shelf-row-gap)] p-0 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6"
    >
      <li v-for="(p, i) in products" :key="p.id">
        <ProductCard :product="p" :eager="i < 4" />
      </li>
    </ul>

    <EmptyState
      v-else-if="!hideEmpty"
      icon="search"
      title="Tidak ada produk yang cocok"
      description="Coba longgarkan filter atau hapus kata kunci pencarian."
      to="/produk"
      action="Lihat semua produk"
    />
  </div>
</template>

<script setup lang="ts">
import type { Product } from '~/types/api';

// hideEmpty: shelf beranda tidak boleh merender state kosong — shelf tanpa isi
// tidak dirender sama sekali (§5.2), jadi grid-nya pun tidak boleh bicara.
withDefaults(defineProps<{ products: Product[]; pending?: boolean; hideEmpty?: boolean; skeletons?: number }>(), {
  pending: false,
  hideEmpty: false,
  skeletons: 8,
});
</script>
