// Idempotency-Key wajib: order service menolak tanpa itu, dan klien membuat
// satu UUID per pembukaan halaman checkout (bukan per klik) supaya retry aman.
import type { CheckoutResult, Item } from '~/types/api';

export default defineEventHandler(async (event) => {
  const key = getHeader(event, 'idempotency-key');
  if (!key) {
    throw createError({ statusCode: 400, statusMessage: 'Idempotency-Key wajib dikirim' });
  }
  const body = await readBody(event);
  // withStatus: 201 = order baru, 200 = key yang sama diputar ulang. Kalau
  // status upstream dibuang, klien tidak bisa membedakan keduanya.
  return upstream<Item<CheckoutResult>>(event, 'order', '/orders', {
    method: 'POST',
    body,
    headers: { 'idempotency-key': key },
    withStatus: true,
  });
});
