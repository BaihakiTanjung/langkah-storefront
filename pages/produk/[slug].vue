<template>
  <div class="container-langkah py-6">
    <Breadcrumbs :crumbs="crumbs" />

    <div class="mt-5 grid gap-8 lg:grid-cols-2">
      <ProductGallery :images="images" :alt="p.name" />

      <div class="flex flex-col gap-5">
        <ProductPurchasePanel :product="p" />

        <UiDivider />

        <section aria-labelledby="deskripsi-title">
          <h2 id="deskripsi-title" class="font-display text-lg font-semibold text-text">Deskripsi</h2>
          <p class="mt-2 whitespace-pre-line text-sm leading-relaxed text-muted">{{ p.description }}</p>
        </section>

        <SizeGuide />
        <ProductReviews />
      </div>
    </div>

    <section v-if="related.length" class="mt-12">
      <h2 class="text-xl">Produk terkait</h2>
      <ProductGrid class="mt-4" :products="related" :categories="categories" />
    </section>
  </div>
</template>

<script setup lang="ts">
// URL absolut ditangkap di setup: resolver head & computed berjalan tanpa
// instance Nuxt, jadi useRuntimeConfig() di dalamnya akan melempar 500.
const abs = useSiteUrl();

import type { Category, Page, Product, ProductDetail } from '~/types/api';

const route = useRoute();
const slug = computed(() => String(route.params.slug));

// 404 asli dari BFF dilempar sebelum render, jadi error page Nuxt yang tampil.
const { data: env } = await useFetch<{ data: ProductDetail }>(`/api/products/${slug.value}`);
if (!env.value?.data) {
  throw createError({ statusCode: 404, statusMessage: 'Produk tidak ditemukan' });
}
const p = computed(() => env.value!.data);

// Galeri memakai foto dari DB hanya kalau URL-nya aset kita sendiri. Baris
// lama di DB masih menyimpan foto Unsplash yang menampilkan kaki, dan seed
// hanya menimpanya saat dijalankan ulang — jadi saring di sini juga.
const images = computed(() => {
  const own = p.value.images.map((i) => i.url).filter((u) => u.startsWith('/products/'));
  return own.length ? own : [productImage(p.value.slug, p.value.hero_image)];
});

const { data: catEnv } = await useFetch<{ data: Category[] }>('/api/categories', {
  key: 'categories',
});
const categories = computed(() => catEnv.value?.data ?? []);

// Slug kategori (bukan id/nama): catalog memfilter lewat `c.slug`.
const categorySlug = computed(
  () => categories.value.find((c) => c.id === p.value.category_id)?.slug ?? null,
);

const { data: relatedPage } = await useFetch<Page<Product>>('/api/products', {
  query: computed(() => ({ category: categorySlug.value, per_page: 5 })),
});
const related = computed(() =>
  (relatedPage.value?.data ?? []).filter((x) => x.slug !== p.value.slug).slice(0, 4),
);

const crumbs = computed(() => [
  { label: 'Beranda', to: '/' },
  { label: 'Semua produk', to: '/produk' },
  { label: p.value.name, to: `/produk/${p.value.slug}` },
]);

const inStock = computed(() => p.value.variants.some((v) => availableStock(v.stock, v.reserved) > 0));
const priceMin = computed(() => Math.min(...p.value.variants.map((v) => v.price), p.value.base_price));

const productLd = computed(() => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Product',
      '@id': `${abs(`/produk/${p.value.slug}`)}#product`,
      name: p.value.name,
      description: p.value.description,
      sku: p.value.variants[0]?.sku,
      image: images.value.map((i) => abs(i)),
      brand: { '@type': 'Brand', name: p.value.brand ?? 'Langkah' },
      offers: {
        '@type': 'Offer',
        url: abs(`/produk/${p.value.slug}`),
        priceCurrency: p.value.currency,
        price: String(priceMin.value),
        availability: inStock.value ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
        itemCondition: 'https://schema.org/NewCondition',
        seller: { '@type': 'Organization', name: 'Langkah' },
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.value.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.label,
        item: abs(c.to),
      })),
    },
  ],
}));

useSeoMeta({
  title: () => p.value.seo_title ?? `${p.value.name} — Langkah`,
  description: () =>
    p.value.seo_description ?? p.value.description?.slice(0, 155) ?? `${p.value.name} original Langkah.`,
  // Product kaya akan dirender lewat JSON-LD; og:type yang valid hanya
  // article|website|product-group|profile, jadi pakai 'website'.
  ogType: 'website',
  ogTitle: () => p.value.name,
  ogImage: () => abs(images.value[0] ?? '/og-default.svg'),
  ogUrl: () => abs(`/produk/${p.value.slug}`),
  twitterCard: 'summary_large_image',
});

useHead({
  link: [{ rel: 'canonical', href: abs(`/produk/${p.value.slug}`) }],
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(productLd.value) }],
});
</script>
