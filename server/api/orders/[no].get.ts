import type { Item, Order } from '~/types/api';

export default defineEventHandler(async (event) => {
  const no = getRouterParam(event, 'no')!;
  return upstream<Item<Order>>(event, 'order', `/orders/${encodeURIComponent(no)}`);
});
