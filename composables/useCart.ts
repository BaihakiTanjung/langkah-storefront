import type { Cart, CartItem } from '~/types/api';

const COOKIE = 'langkah_cart';
const MAX_AGE = 60 * 60 * 24 * 30;

export function useCart() {
  const cartId = useCookie<string | null>(COOKIE, {
    maxAge: MAX_AGE,
    sameSite: 'lax',
    httpOnly: false,
    path: '/',
  });

  // Payload SSR, jadi isi keranjang sudah ada di HTML pertama.
  const { data, refresh, pending } = useAsyncData<Cart | null>(
    'cart',
    async () => {
      if (!cartId.value) return null;
      try {
        const res = await $fetch<{ data: Cart }>(`/api/cart/${cartId.value}`);
        return res.data;
      } catch {
        cartId.value = null;
        return null;
      }
    },
    { watch: [cartId], default: () => null },
  );

  const cart = computed(() => data.value ?? null);
  const items = computed<CartItem[]>(() => cart.value?.items ?? []);
  const count = computed(() => cart.value?.item_count ?? 0);
  const subtotal = computed(() => cart.value?.subtotal ?? 0);

  async function ensure(): Promise<string> {
    if (cartId.value) return cartId.value;
    const res = await $fetch<{ data: { cart_id: string } }>('/api/cart', { method: 'POST' });
    cartId.value = res.data.cart_id;
    return res.data.cart_id;
  }

  /** Tambah satu varian. `item` hanya snapshot harga/nama; order menetapkan ulang saat checkout. */
  async function add(item: Omit<CartItem, 'qty'> & { qty?: number }) {
    const id = await ensure();
    const res = await $fetch<{ data: Cart }>(`/api/cart/${id}/items`, {
      method: 'POST',
      body: { qty: 1, ...item },
    });
    data.value = res.data;
    return res.data;
  }

  async function setQty(sku: string, qty: number) {
    if (!cartId.value) return;
    const res = await $fetch<{ data: Cart }>(
      `/api/cart/${cartId.value}/items/${encodeURIComponent(sku)}`,
      { method: 'PATCH', body: { qty } },
    );
    data.value = res.data;
  }

  /** qty 0 = hapus baris (aturan cart service), satu endpoint untuk dua aksi. */
  async function remove(sku: string) {
    return setQty(sku, 0);
  }

  function reset() {
    cartId.value = null;
    data.value = null;
  }

  return { cartId, cart, items, count, subtotal, pending, add, setQty, remove, refresh, reset };
}
