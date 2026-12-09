<template>
  <!-- §3.8. App block + 4 kolom link. QR belum ada → kotak 120×120 tetap
       direservasi (min-w/min-h) supaya tinggi kolom tidak melompat nanti. -->
  <footer class="border-t border-border bg-surface">
    <div class="container-langkah py-10">
      <NuxtLink to="/" aria-label="Langkah — beranda" class="inline-block text-text no-underline">
        <BrandLogo />
      </NuxtLink>
    </div>

    <div class="container-langkah grid grid-cols-2 gap-x-6 gap-y-10 pb-12 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">
      <div class="col-span-2 lg:col-span-1">
        <h2 class="text-[14px] font-bold leading-5 text-text">Unduh aplikasi Langkah</h2>
        <div class="mt-3 flex flex-wrap items-center gap-2">
          <StoreBadge variant="apple" />
          <StoreBadge variant="google" />
        </div>
        <p class="mt-2 text-[11px] leading-4 text-muted">Segera hadir</p>
        <p class="mt-4 flex items-center gap-1.5 text-[14px] font-bold leading-5 text-text">
          <UiIcon name="check" class="size-4 text-highlight" />
          Autentik. Dijamin.
        </p>
        <p class="mt-2 text-[11px] leading-4 text-muted">
          Setiap produk diperiksa sebelum dikirim. Retur 30 hari untuk tukar ukuran.
        </p>
      </div>

      <div v-for="col in columns" :key="col.title">
        <h2 class="text-[12px] font-bold uppercase leading-4 tracking-[0.06em] text-text">{{ col.title }}</h2>
        <ul class="m-0 mt-3 grid list-none gap-3 p-0">
          <li v-for="l in col.links" :key="l.label">
            <!-- §7.3: tap target 44 di mobile ada di anchor, bukan di <li> — anchor
                 `block` tidak mewarisi tinggi li, jadi min-h-11 dulu tidak berpengaruh. -->
            <NuxtLink :to="l.to" class="block min-h-11 py-1.5 text-[13px] leading-[18px] text-muted no-underline hover:text-text lg:min-h-0">
              {{ l.label }}
            </NuxtLink>
          </li>
        </ul>
      </div>
    </div>

    <div class="border-t border-border">
      <div class="container-langkah py-4 text-[11px] leading-4 text-muted">
        <p>&copy; {{ year }} Langkah. Seluruh hak cipta dilindungi.</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import type { Category } from '~/types/api';

const { data: catEnv } = await useFetch<{ data: Category[] }>('/api/categories', {
  key: 'categories',
});
const categories = computed(() => catEnv.value?.data ?? []);

const columns = computed(() => [
  {
    title: 'Produk',
    links: [{ label: 'Semua produk', to: '/produk' }, ...categories.value.map((c) => ({ label: c.name, to: `/kategori/${c.slug}` }))],
  },
  {
    title: 'Bantuan',
    links: [
      { label: 'Lacak pesanan', to: '/lacak' },
      { label: 'Keranjang', to: '/keranjang' },
      { label: 'Panduan ukuran', to: '/produk' },
      { label: 'Retur', to: '/lacak' },
    ],
  },
  {
    title: 'Tentang',
    links: [
      { label: 'Cerita Langkah', to: '/' },
      { label: 'Pengrajin', to: '/' },
      { label: 'Bahan & perawatan', to: '/' },
    ],
  },
  {
    title: 'Ikuti',
    links: [
      { label: 'Instagram', to: 'https://instagram.com/' },
      { label: 'TikTok', to: 'https://tiktok.com/' },
      { label: 'WhatsApp', to: 'https://wa.me/622112345678' },
    ],
  },
]);

// Tahun dihitung di server supaya prerender & klien tidak berbeda (hydration
// mismatch = Vue membuang seluruh subtree).
const year = new Date().getFullYear();
</script>
