// `POST /api/cart/merge` — dipanggil setelah login/register sukses.
//
// `user_id` TIDAK datang dari body: klien bisa mengarang id user lain dan
// menyerap keranjangnya. BFF membacanya dari sesi (`GET /auth/me` dengan cookie
// permintaan), jadi satu-satunya id yang bisa di-merge adalah id pemilik cookie
// `sid` yang sedang dipakai.
//
// `guest_token` juga tidak dari body: cookie `langkah_guest` HttpOnly di-set
// handler `POST /api/cart`, jadi JS tidak pernah melihatnya.
//
// Setelah merge, keranjang guest dihapus di service dan isinya hidup di
// `user:<uuid>`. Cookie `langkah_cart` ditulis ulang di sini supaya sesi SSR
// berikutnya membaca keranjang user, bukan id yang sudah lenyap.
import type { Cart } from '~/types/api';

const CART_COOKIE = 'langkah_cart';
const GUEST_COOKIE = 'langkah_guest';
const MAX_AGE = 60 * 60 * 24 * 30;

export default defineEventHandler(async (event) => {
  const guest = getCookie(event, GUEST_COOKIE);
  if (!guest) {
    // Tidak ada keranjang guest: bukan error, hanya tidak ada yang dipindah.
    return { data: null };
  }

  const cookie = getRequestHeader(event, 'cookie') ?? '';
  let userId: string;
  try {
    const me = await upstream<{ data: { user: { id: string } } }>(event, 'auth', '/auth/me', {
      headers: { cookie },
    });
    userId = me.data.user.id;
  } catch {
    throw createError({ statusCode: 401, statusMessage: 'belum masuk', data: { code: 'unauthorized' } });
  }

  let cart: Cart;
  try {
    const res = await upstream<{ data: Cart }>(event, 'cart', '/carts/merge', {
      method: 'POST',
      body: { guest_token: guest, user_id: userId },
    });
    cart = res.data;
  } catch {
    // 404 = token sudah pernah di-merge atau kedaluwarsa. Keranjang user yang
    // ada tetap yang benar; jangan gagalkan login karenanya.
    deleteCookie(event, GUEST_COOKIE, { path: '/' });
    return { data: null };
  }

  deleteCookie(event, GUEST_COOKIE, { path: '/' });
  setCookie(event, CART_COOKIE, cart.id, { maxAge: MAX_AGE, sameSite: 'lax', httpOnly: false, path: '/' });
  return { data: cart };
});
