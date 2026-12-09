import type { Item, ProductDetail } from '~/types/api';

export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug')!;
  return upstream<Item<ProductDetail>>(event, 'catalog', `/products/${encodeURIComponent(slug)}`);
});
