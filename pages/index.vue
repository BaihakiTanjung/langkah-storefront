<template>
  <div>
    <!-- §7.6: satu h1 per halaman. Banner headline = h2, jadi h1 dokumen
         ditaruh di sini sebagai teks nyata (bukan display:none). -->
    <h1 class="sr-only">Langkah — sepatu &amp; sandal kulit Indonesia</h1>
    <!-- Urutan section = §3. Tiap banner hidup di dalam blok berjarak sama
         (--section-gap), jadi ritme halaman tidak diatur per section. -->
    <div class="container-langkah">
      <div class="flex flex-col gap-[var(--section-gap)] py-[var(--section-gap)]">
        <div class="flex flex-col gap-6">
          <BannerSlider :slides="slides" />
          <ProductShelf
            :products="newest"
            title="Terbaru"
            :subtitle="`${newest.length} produk`"
            view-all-to="/produk"
            :skeletons="12"
          />
        </div>

        <!-- Satu blok = satu section. `useInView` mengembalikan function ref,
             jadi `:ref="shelfEls[i]"` langsung — ref objek di dalam v-for
             dikumpulkan Vue jadi array dan IntersectionObserver.observe(array)
             melempar 500 saat hydrate. -->
        <div
          v-for="(s, i) in shelves"
          :key="s.slug"
          :ref="shelfEls[i]"
          class="flex flex-col gap-6"
        >
          <ProductShelf
            :products="s.products"
            :title="s.title"
            :subtitle="s.products.length ? `${s.products.length} produk` : ''"
            :view-all-to="`/kategori/${s.slug}`"
            :pending="s.pending"
            :skeletons="6"
          />
        </div>

        <CategoryTiles :categories="categories" :products="newest" />

        <div ref="brandsEl">
          <BrandStrip :brands="brands" />
        </div>

        <HelpStrip />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// URL absolut ditangkap di setup: resolver head & computed berjalan tanpa
// instance Nuxt, jadi useRuntimeConfig() di dalamnya akan melempar 500.
const abs = useSiteUrl();

import type { Category, Facets, Page, Product } from '~/types/api';

// H1 dokumen. Banner headline = h2 (satu h1 per halaman, §7.6).
useSeoMeta({
  title: 'Langkah — sepatu & sandal kulit Indonesia',
  description:
    'Toko sepatu dan sandal original buatan Indonesia. Sneakers, formal, running, sandal kulit. Gratis ongkir, COD, retur 30 hari.',
  ogType: 'website',
  ogTitle: 'Langkah — sepatu & sandal kulit Indonesia',
  ogDescription: 'Sepatu dan sandal original, nyaman dipakai harian. Gratis ongkir & COD.',
  ogImage: '/og-default.svg',
  twitterCard: 'summary_large_image',
});

// Banner copy per kategori (§3.6 tabel). Slug tak dikenal jatuh ke nama
// kategorinya sendiri — tidak ada shelf yang hilang diam-diam.
const COPY: Record<string, { eyebrow: string; headline: string; title: string }> = {
  'sepatu-sneakers': { eyebrow: 'Sneakers', headline: 'Sneakers pilihan', title: 'Sneakers' },
  'sepatu-running': { eyebrow: 'Running', headline: 'Untuk lari', title: 'Running' },
  'sepatu-formal': { eyebrow: 'Formal', headline: 'Sepatu kantor', title: 'Formal & kantor' },
  'sepatu-boots': { eyebrow: 'Boots', headline: 'Boots kulit', title: 'Boots' },
  'sandal-kasual': { eyebrow: 'Kasual', headline: 'Sandal harian', title: 'Sandal kasual' },
  'sandal-formal': { eyebrow: 'Formal', headline: 'Sandal formal', title: 'Sandal formal' },
  'sandal-outdoor': { eyebrow: 'Outdoor', headline: 'Sandal gunung', title: 'Sandal outdoor' },
  perawatan: { eyebrow: 'Perawatan', headline: 'Rawat sepatumu', title: 'Perawatan' },
};

// Di atas fold: produk terbaru (banner + shelf "Terbaru") dan kategori (nav).
// Keduanya tetap SSR — jangan di-lazy.
const { data: catalog } = await useFetch<Page<Product>>('/api/products', {
  query: { per_page: 12, sort: 'newest' },
  key: 'home-products',
});
const { data: catEnv } = await useFetch<{ data: Category[] }>('/api/categories', {
  key: 'categories',
});
// Brand = facet katalog, bukan dedup dari 12 produk terbaru: dengan >12 produk
// dedup itu diam-diam kehilangan brand yang produknya tidak masuk halaman 1.
// Satu-satunya pemakai facet = BrandStrip di bawah fold, jadi `immediate: false`.
const { data: facetEnv, refresh: loadFacets } = useFetch<{ data: Facets }>('/api/filters', {
  key: 'facets',
  immediate: false,
});

const newest = computed(() => catalog.value?.data ?? []);
const categories = computed(() => catEnv.value?.data ?? []);
const heroImage = computed(() => {
  const f = newest.value[0];
  return f ? productImage(f.slug, f.hero_image) : null;
});

// Satu request per kategori, key unik per slug: key konstan + query berubah =
// respons pertama diputar ulang di setiap SPA nav (kelas bug t_e319fe32).
// `immediate: false` = nol request saat SSR/hydrate; tiap shelf punya observer
// sendiri dan fetch baru jalan saat blok-nya masuk viewport (rootMargin 200px).
//
// ponytail: konsekuensinya isi bawah fold TIDAK ada di HTML awal — crawler yang
// tidak menjalankan JS hanya melihat banner + shelf "Terbaru". Kalau owner butuh
// SEO penuh, buang `immediate: false` di sini dan di facets, balik ke SSR penuh
// (biayanya kembali ke 5 request katalog paralel per kunjungan).
// Penanda "fetch shelf sudah selesai" per slug. Status useAsyncData tidak bisa
// dipakai: dengan `immediate: false` + `default: []` status sudah 'success'
// setelah hydrate, jadi skeleton hilang sebelum request jalan (layout jump).
const shelfLoaded = reactive<Record<string, boolean>>({});

const shelfData = categories.value.map((c) =>
  useAsyncData<Product[]>(
    `home-shelf-${c.slug}`,
    async () => {
      try {
        const res = await $fetch<Page<Product>>('/api/products', {
          query: { per_page: 6, category: c.slug },
        });
        return res.data;
      } finally {
        // Sukses atau gagal, skeleton tidak boleh menggantung selamanya.
        shelfLoaded[c.slug] = true;
      }
    },
    { default: () => [] as Product[], immediate: false },
  ),
);

// Satu observer per blok (urutan array = urutan `categories` di template).
// CategoryTiles tidak butuh observer: ia hanya memakai kategori + 12 produk
// terbaru yang sudah SSR, tanpa request baru.
const shelfEls = categories.value.map((_, i) => useInView(() => shelfData[i]?.refresh()));
const brandsEl = useInView(() => loadFacets());

const shelves = computed(() =>
  categories.value.map((c, i) => {
    const d = shelfData[i];
    const products = d?.data.value ?? [];
    const copy = COPY[c.slug] ?? {
      eyebrow: c.name,
      headline: c.name,
      title: c.name,
    };
    return {
      slug: c.slug,
      ...copy,
      products,
      // Skeleton sampai fetch shelf benar-benar selesai — tidak ada layout jump.
      pending: !shelfLoaded[c.slug],
    };
  }),
);

// §3.7: brand dari facet katalog (semua produk aktif, bukan 12 terbaru).
const brands = computed(() => facetEnv.value?.data.brands ?? []);

// Sorotan: slide pertama kampanye 2026, sisanya satu slide per kategori nyata.
// Dibangun dari `categories` (SSR), bukan dari shelf: shelf di-lazy, jadi
// gambarnya belum ada saat HTML pertama — BannerCard tetap utuh tanpa gambar.
const slides = computed(() => [
  {
    id: 'banner-terbaru',
    eyebrow: 'Koleksi 2026',
    headline: 'Langkah baru',
    cta: 'Belanja sekarang',
    to: '/produk?sort=newest',
    image: heroImage.value,
  },
  ...categories.value.map((c) => {
    const copy = COPY[c.slug] ?? { eyebrow: c.name, headline: c.name };
    return {
      id: `banner-${c.slug}`,
      eyebrow: copy.eyebrow,
      headline: copy.headline,
      cta: 'Lihat semua',
      to: `/kategori/${c.slug}`,
      image: null,
    };
  }),
]);

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Langkah',
        url: abs('/'),
        logo: abs('/favicon.svg'),
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer service',
          email: 'halo@langkah.id',
          areaServed: 'ID',
          availableLanguage: 'id',
        },
      }),
    },
  ],
});
</script>
