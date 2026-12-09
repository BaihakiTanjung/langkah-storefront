<template>
  <!-- §3.5. 4 kategori = 4 kolom; caption di bawah tile hanya >=768. -->
  <ul class="m-0 grid list-none grid-cols-2 gap-x-[var(--grid-gap)] gap-y-3 p-0 md:grid-cols-4">
    <li v-for="c in categories" :key="c.slug">
      <NuxtLink :to="`/kategori/${c.slug}`" class="group flex flex-col gap-1.5 no-underline">
        <div class="flex h-14 items-center justify-between gap-2 overflow-hidden rounded-xl bg-surface-sunken px-4 md:h-[78px] xl:h-24">
          <span class="text-[10px] font-bold uppercase leading-[14px] tracking-[0.06em] text-text">
            {{ c.name }}
          </span>
          <img
            v-if="thumb(c)"
            :src="thumb(c)"
            alt=""
            aria-hidden="true"
            class="h-full w-auto object-contain transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            loading="lazy"
            decoding="async"
          />
        </div>
        <span class="hidden text-[12px] leading-4 text-muted md:block">{{ c.name }}</span>
      </NuxtLink>
    </li>
  </ul>
</template>

<script setup lang="ts">
import type { Category, Product } from '~/types/api';

// thumb: foto produk pertama di kategori itu. Tidak ada endpoint thumbnail
// kategori, dan tile tanpa gambar tetap utuh (kotaknya tidak diciutkan).
const props = defineProps<{ categories: Category[]; products: Product[] }>();

function thumb(c: Category): string | undefined {
  const p = props.products.find((x) => x.category_id === c.id);
  return p ? productImage(p.slug, p.hero_image) : undefined;
}
</script>
