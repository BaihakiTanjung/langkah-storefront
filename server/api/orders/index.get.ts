// Riwayat per nomor HP — dipakai /lacak. Parameter `phone` diteruskan; order
// service menolak nomor kosong dengan 400.
import type { Item, Order } from '~/types/api';

export default defineEventHandler(async (event) => {
  const phone = String(getQuery(event).phone ?? '').trim();
  if (!phone) throw createError({ statusCode: 400, statusMessage: 'Nomor HP wajib diisi' });
  return upstream<Item<Order[]>>(event, 'order', `/orders?phone=${encodeURIComponent(phone)}`);
});
