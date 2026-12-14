<template>
  <CatalogTemplate
    :title="category?.name ?? 'Kategori'"
    :description="`Koleksi ${category?.name?.toLowerCase() ?? ''} original Langkah.`"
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
    <template v-if="products.length || pending">
      <ProductGrid :products="products" :categories="categories" :pending="pending" />
      <UPagination
        v-if="meta && meta.total > meta.per_page"
        class="mt-6 flex justify-center"
        :page="meta.page"
        :items-per-page="meta.per_page"
        :total="meta.total"
        @update:page="setPage"
      />
    </template>
    <EmptyState
      v-else
      icon="search"
      title="Kategori ini masih kosong"
      description="Belum ada produk aktif di kategori ini. Lihat koleksi lain dulu."
      to="/produk"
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
const slug = computed(() => String(route.params.slug));

// Kategori = filter tetap di path, bukan query: kontennya berbeda, jadi punya
// URL sendiri (spec §9.2) dan canonical ke dirinya sendiri.
const { data: catEnv } = await useFetch<{ data: Category[] }>('/api/categories', {
  key: 'categories',
});
const categories = computed(() => catEnv.value?.data ?? []);
const category = computed(() => categories.value.find((c) => c.slug === slug.value) ?? null);

if (!category.value) {
  throw createError({ statusCode: 404, statusMessage: 'Kategori tidak ditemukan' });
}

const active = computed<Record<string, string | null>>(() => ({
  category: slug.value,
  size: (route.query.size as string) || null,
  color: (route.query.color as string) || null,
  brand: (route.query.brand as string) || null,
  min_price: (route.query.min_price as string) || null,
  max_price: (route.query.max_price as string) || null,
}));
const sort = computed(() => (route.query.sort as string) || 'newest');
const page = computed(() => Number(route.query.page) || 1);

const { data, pending } = await useFetch<Page<Product>>('/api/products', {
  query: computed(() => ({ ...route.query, category: slug.value, per_page: 12 })),
});
// Facet kontekstual: kategori (dari path) + brand aktif. Tanpa ini sidebar
// menampilkan brand yang tidak punya produk di kategori ini.
const { data: facetEnv } = await useFetch<{ data: Facets }>('/api/filters', {
  query: computed(() => ({
    category: slug.value,
    brand: (route.query.brand as string) || undefined,
  })),
});

const products = computed(() => data.value?.data ?? []);
const meta = computed(() => data.value?.meta ?? null);
const facets = computed(() => facetEnv.value?.data ?? null);
const crumbs = computed(() => [
  { label: 'Beranda', to: '/' },
  { label: 'Semua produk', to: '/produk' },
  { label: category.value?.name ?? 'Kategori', to: `/kategori/${slug.value}` },
]);

function push(next: Record<string, unknown>) {
  const query: Record<string, string> = {};
  for (const [k, v] of Object.entries({ ...route.query, ...next })) {
    if (v !== null && v !== undefined && v !== '') query[k] = String(v);
  }
  delete query.page;
  router.push({ path: route.path, query });
}
const setFilter = (key: string, value: string | null) => push({ [key]: value });
const setRange = (min: number | null, max: number | null) => push({ min_price: min, max_price: max });
const setSort = (value: string) =>
  router.push({ path: route.path, query: { ...route.query, sort: value } });
const setPage = (n: number) =>
  router.push({ path: route.path, query: { ...route.query, page: String(n) } });

const filtered = computed(
  () => ['size', 'color', 'brand', 'min_price', 'max_price'].some((k) => route.query[k]) || page.value > 1,
);

useSeoMeta({
  title: () => `${category.value?.name ?? 'Kategori'} original — Langkah`,
  description: () =>
    `Koleksi ${category.value?.name?.toLowerCase() ?? ''} Langkah: original, nyaman, garansi retur 30 hari.`,
  ogType: 'website',
  ogImage: '/og-default.svg',
});

useHead({
  link: [{ rel: 'canonical', href: abs(`/kategori/${slug.value}`) }],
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
          {
            '@type': 'ListItem',
            position: 3,
            name: category.value?.name ?? 'Kategori',
            item: abs(`/kategori/${slug.value}`),
          },
        ],
      }),
    },
  ],
});
</script>
