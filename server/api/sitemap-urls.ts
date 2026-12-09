// Sumber URL sitemap: semua produk + kategori dari catalog, plus halaman statis.
// Dipanggil @nuxtjs/sitemap saat /sitemap.xml diminta, jadi produk baru ikut
// tanpa rebuild.
import type { Category, Page, Product } from '~/types/api';

// Mapping foto ada di satu tempat: composables/useShop.ts. Diimpor eksplisit
// karena paket server Nitro tidak meng-auto-import composables/.
import { productImage } from '~/composables/useShop';

type SitemapUrl = {
  loc: string;
  lastmod?: string;
  changefreq?: 'daily' | 'weekly' | 'monthly';
  priority?: 0.3 | 0.8 | 0.9 | 1;
  images?: { loc: string }[];
};

export default defineSitemapEventHandler(async (event): Promise<SitemapUrl[]> => {
  const [products, categories] = await Promise.all([
    upstream<Page<Product>>(event, 'catalog', '/products?per_page=60'),
    upstream<{ data: Category[] }>(event, 'catalog', '/categories'),
  ]);

  return [
    { loc: '/', changefreq: 'daily', priority: 1 },
    { loc: '/produk', changefreq: 'daily', priority: 0.9 },
    { loc: '/lacak', changefreq: 'monthly', priority: 0.3 },
    ...categories.data.map((c) => ({
      loc: `/kategori/${c.slug}`,
      changefreq: 'weekly' as const,
      priority: 0.8 as const,
    })),
    ...products.data.map((p) => ({
      loc: `/produk/${p.slug}`,
      lastmod: p.updated_at,
      changefreq: 'weekly' as const,
      priority: 0.8 as const,
      images: [{ loc: productImage(p.slug, p.hero_image) }],
    })),
  ];
});
