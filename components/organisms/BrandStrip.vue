<template>
  <!-- Brand = merek produk yang dijual, dibaca dari facet katalog. Grid 2 kolom
       di mobile, 4 di layar lebar; satu badge terpusat hanya kalau datanya
       memang cuma satu. -->
  <section v-if="brands.length" aria-labelledby="brand-title" class="border-y border-border py-6">
    <h2 id="brand-title" class="text-[18px] font-bold leading-6 tracking-[-0.01em] text-text">Brand</h2>
    <ul class="m-0 mt-4 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-4">
      <li
        v-for="b in brands"
        :key="b"
        class="flex min-h-[72px] min-w-0 flex-col items-center justify-center rounded-xl border border-border bg-surface px-3 py-3 text-center"
      >
        <span class="max-w-full break-words font-display text-[16px] font-extrabold leading-[20px] text-text sm:text-[20px] sm:leading-[24px]">{{ b }}</span>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
// Pertumbuhan: kalau /api/brands lahir, hanya prop ini yang berubah.
defineProps<{ brands: string[] }>();
</script>
