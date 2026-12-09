// Buat keranjang guest sekali per browser. Cart id disimpan di cookie oleh
// klien (useCart) — server tidak menebak identitas.
//
// `guest_token` dari service disimpan di cookie HttpOnly terpisah: hanya itu
// kunci yang bisa di-merge ke keranjang user saat login (POST /api/cart/merge),
// dan JS tidak perlu — juga tidak boleh — melihatnya.
import type { CreatedCart, Item } from '~/types/api';

const GUEST_COOKIE = 'langkah_guest';
const MAX_AGE = 60 * 60 * 24 * 30;

export default defineEventHandler(async (event) => {
  const res = await upstream<Item<CreatedCart>>(event, 'cart', '/carts', { method: 'POST' });
  setCookie(event, GUEST_COOKIE, res.data.guest_token, {
    maxAge: MAX_AGE,
    sameSite: 'lax',
    httpOnly: true,
    path: '/',
  });
  return res;
});
