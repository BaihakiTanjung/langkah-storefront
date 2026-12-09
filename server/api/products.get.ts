// Proxy listing. Query string diteruskan apa adanya — catalog sudah
// memvalidasi & menormalisasi (page/per_page/sort), tidak perlu duplikasi.
import type { Page, Product } from '~/types/api';

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(query)) {
    if (typeof v === 'string' && v !== '') qs.set(k, v);
  }
  const suffix = qs.toString() ? `?${qs}` : '';
  return upstream<Page<Product>>(event, 'catalog', `/products${suffix}`);
});
