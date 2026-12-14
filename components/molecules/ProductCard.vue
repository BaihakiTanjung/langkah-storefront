<template>
  <!-- v2 §4.1: tanpa background, tanpa border, tanpa shadow saat diam.
       Pemisah antar kartu = gap grid, bukan garis. -->
  <article class="group flex h-full flex-col">
    <NuxtLink
      :to="`/produk/${product.slug}`"
      class="relative block aspect-square overflow-hidden rounded-xl bg-transparent"
    >
      <img
        :src="image"
        :alt="`Foto produk ${product.name}`"
        width="800"
        height="800"
        :loading="eager ? 'eager' : 'lazy'"
        decoding="async"
        class="size-full object-contain transition-transform duration-200 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        :class="soldOut ? 'opacity-40' : ''"
      />
      <span
        v-if="badge"
        class="absolute left-2 top-2 inline-flex h-5 items-center rounded-sm px-1.5 text-[10px] font-bold uppercase leading-none tracking-[0.06em]"
        :class="badge.cls"
      >{{ badge.label }}</span>
    </NuxtLink>
    <div class="flex flex-1 flex-col gap-1 pt-3">
      <!-- Brand = satu baris di atas nama, supaya "setiap produk punya brand"
           bisa diverifikasi tanpa buka halaman detail. -->
      <p class="text-[11px] uppercase tracking-[0.06em] text-muted">{{ product.brand }}</p>
      <!-- min-h 2 baris: nama 1 baris tidak boleh bikin kartu tetangga lebih pendek. -->
      <h3 class="line-clamp-2 min-h-[36px] text-[13px] font-normal leading-[18px] text-text">
        <NuxtLink :to="`/produk/${product.slug}`" class="text-inherit no-underline">{{ product.name }}</NuxtLink>
      </h3>
      <div class="mt-auto flex flex-wrap items-baseline gap-x-2">
        <UiPrice :value="product.base_price" :compare-at="product.compare_at_price" size="sm" />
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { Product } from '~/types/api';

const props = withDefaults(defineProps<{ product: Product; eager?: boolean }>(), {
  eager: false,
});

const image = computed(() => productImage(props.product.slug, props.product.hero_image));
const soldOut = computed(() => props.product.status !== 'active');

// Satu badge per kartu. Prioritas: Habis > diskon > Baru — dua badge di kartu
// 6 kolom saling menutupi.
const badge = computed(() => {
  if (soldOut.value) return { label: 'Habis', cls: 'bg-text text-white' };
  const discount = props.product.compare_at_price;
  if (discount && discount > props.product.base_price) {
    const pct = Math.round((1 - props.product.base_price / discount) * 100);
    return { label: `-${pct}%`, cls: 'bg-primary text-primary-contrast' };
  }
  if (Date.now() - new Date(props.product.created_at).getTime() < 14 * 864e5)
    return { label: 'Baru', cls: 'border border-text bg-surface text-text' };
  return null;
});
</script>
