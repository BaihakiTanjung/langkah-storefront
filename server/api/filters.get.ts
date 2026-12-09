import type { Facets, Item } from '~/types/api';

export default defineEventHandler(async (event) => {
  return upstream<Item<Facets>>(event, 'catalog', '/filters');
});
