import type { Cart, Item } from '~/types/api';

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')!;
  const body = await readBody(event);
  return upstream<Item<Cart>>(event, 'cart', `/carts/${encodeURIComponent(id)}/items`, {
    method: 'POST',
    body,
  });
});
