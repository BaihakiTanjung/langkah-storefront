import type { Cart, Item } from '~/types/api';

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')!;
  return upstream<Item<Cart>>(event, 'cart', `/carts/${encodeURIComponent(id)}`);
});
