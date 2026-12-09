import type { Category, Item } from '~/types/api';

export default defineEventHandler(async (event) => {
  return upstream<Item<Category[]>>(event, 'catalog', '/categories');
});
