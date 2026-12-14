<template>
  <!-- Brand = merek produk yang dijual, dibaca dari facet katalog. Grid 2 kolom
       di mobile, 4 di layar lebar; satu badge terpusat hanya kalau datanya
       memang cuma satu.
       Tiap badge = link ke /produk?brand=<nama>; rute /produk sudah membaca
       query itu dan chip brand di sidebar ikut aktif. -->
  <section v-if="brands.length" aria-labelledby="brand-title" class="border-y border-border py-6">
    <h2 id="brand-title" class="text-[18px] font-bold leading-6 tracking-[-0.01em] text-text">Brand</h2>
    <ul class="m-0 mt-4 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-4">
      <li v-for="b in brands" :key="b">
        <NuxtLink
          :to="`/produk?brand=${encodeURIComponent(b)}`"
          :aria-label="`Lihat produk brand ${b}`"
          class="flex min-h-[72px] min-w-0 flex-col items-center justify-center rounded-xl border border-border bg-surface px-3 py-3 text-center text-text transition-colors hover:border-text hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-text focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
        >
          <span class="max-w-full break-words font-display text-[16px] font-extrabold leading-[20px] sm:text-[20px] sm:leading-[24px]">{{ b }}</span>
        </NuxtLink>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
// Pertumbuhan: kalau /api/brands lahir, hanya prop ini yang berubah.
defineProps<{ brands: string[] }>();
</script>
