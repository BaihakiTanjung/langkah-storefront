// qty 0 menghapus baris (aturan cart service), jadi satu endpoint untuk ubah & hapus.
import type { Cart, Item } from '~/types/api';

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')!;
  const sku = getRouterParam(event, 'sku')!;
  const body = await readBody(event);
  return upstream<Item<Cart>>(
    event,
    'cart',
    `/carts/${encodeURIComponent(id)}/items/${encodeURIComponent(sku)}`,
    { method: 'PATCH', body },
  );
});
