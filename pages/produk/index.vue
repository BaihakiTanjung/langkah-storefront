<template>
  <CatalogTemplate
    title="Semua produk"
    description="Sepatu, sandal, dan alas kaki original buatan Indonesia."
    :crumbs="crumbs"
    :categories="categories"
    :facets="facets"
    :active="active"
    :sort="sort"
    :total="meta?.total"
    @filter="setFilter"
    @range="setRange"
    @sort="setSort"
  >
    <ProductGrid :products="products" :categories="categories" :pending="pending" />

    <UPagination
      v-if="meta && meta.total > meta.per_page"
      class="mt-6 flex justify-center"
      :page="meta.page"
      :items-per-page="meta.per_page"
      :total="meta.total"
      @update:page="setPage"
    />
  </CatalogTemplate>
</template>

<script setup lang="ts">
// URL absolut ditangkap di setup: resolver head & computed berjalan tanpa
// instance Nuxt, jadi useRuntimeConfig() di dalamnya akan melempar 500.
const abs = useSiteUrl();

import type { Category, Facets, Page, Product } from '~/types/api';

const route = useRoute();
const router = useRouter();

// Query URL = state filter. Tidak ada localStorage: setiap kombinasi bisa
// di-bookmark, dibagikan, dan dirayapi.
const active = computed<Record<string, string | null>>(() => ({
  category: (route.query.category as string) || null,
  size: (route.query.size as string) || null,
  color: (route.query.color as string) || null,
  brand: (route.query.brand as string) || null,
  min_price: (route.query.min_price as string) || null,
  max_price: (route.query.max_price as string) || null,
}));
const sort = computed(() => (route.query.sort as string) || 'newest');
const page = computed(() => Number(route.query.page) || 1);

const { data, pending } = await useFetch<Page<Product>>('/api/products', {
  query: computed(() => ({ ...route.query, per_page: 12 })),
});
// Facet kontekstual bila kategori dipilih lewat query (mis. dari nav).
const { data: facetEnv } = await useFetch<{ data: Facets }>('/api/filters', {
  query: computed(() => ({
    category: (route.query.category as string) || undefined,
    brand: (route.query.brand as string) || undefined,
  })),
});
const { data: catEnv } = await useFetch<{ data: Category[] }>('/api/categories', {
  key: 'categories',
});

const products = computed(() => data.value?.data ?? []);
const meta = computed(() => data.value?.meta ?? null);
const facets = computed(() => facetEnv.value?.data ?? null);
const categories = computed(() => catEnv.value?.data ?? []);

const crumbs = [
  { label: 'Beranda', to: '/' },
  { label: 'Semua produk', to: '/produk' },
];

function push(next: Record<string, unknown>) {
  const query: Record<string, string> = {};
  for (const [k, v] of Object.entries({ ...route.query, ...next })) {
    if (v !== null && v !== undefined && v !== '') query[k] = String(v);
  }
  delete query.page; // filter berubah = mulai dari halaman 1
  router.push({ path: route.path, query });
}

const setFilter = (key: string, value: string | null) => push({ [key]: value });
const setRange = (min: number | null, max: number | null) => push({ min_price: min, max_price: max });
const setSort = (value: string) =>
  router.push({ path: route.path, query: { ...route.query, sort: value } });
const setPage = (n: number) =>
  router.push({ path: route.path, query: { ...route.query, page: String(n) } });

// >1 filter atau page>1 = kombinasi tak terbatas; yang diindeks hanya /produk bersih.
const filtered = computed(
  () =>
    ['q', 'size', 'color', 'brand', 'min_price', 'max_price'].some((k) => route.query[k]) || page.value > 1,
);

useSeoMeta({
  title: 'Semua produk — sepatu & sandal original | Langkah',
  description:
    'Jelajahi seluruh koleksi sepatu, sneakers, formal, running, dan sandal kulit original Langkah. Filter berdasarkan ukuran, warna, dan harga.',
  ogType: 'website',
  ogImage: '/og-default.svg',
});

useHead({
  link: [{ rel: 'canonical', href: abs('/produk') }],
  meta: filtered.value ? [{ name: 'robots', content: 'noindex, follow' }] : [],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: abs('/') },
          { '@type': 'ListItem', position: 2, name: 'Semua produk', item: abs('/produk') },
        ],
      }),
    },
  ],
});
</script>
