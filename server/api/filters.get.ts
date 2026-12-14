import type { Facets, Item } from '~/types/api';

export default defineEventHandler(async (event) => {
  // Teruskan filter aktif (category/brand) supaya facet kontekstual: brand
  // yang tidak punya produk di kategori ini tidak muncul di sidebar.
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(getQuery(event))) {
    if (typeof v === 'string' && v !== '') qs.set(k, v);
  }
  const suffix = qs.toString() ? `?${qs}` : '';
  return upstream<Item<Facets>>(event, 'catalog', `/filters${suffix}`);
});
