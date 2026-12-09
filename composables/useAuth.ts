import type { AuthUser, Cart } from '~/types/api';

export function useAuth() {
  const cart = useCart();

  // `useRequestFetch` meneruskan header permintaan (termasuk cookie `sid`) saat
  // SSR; `$fetch` biasa tidak, jadi server akan selalu melihat "belum login"
  // dan header berkedip dari "Masuk" ke nama user setelah hydration.
  const request = useRequestFetch();

  // Payload SSR: header tahu status login di HTML pertama, tanpa kedip.
  const { data, refresh } = useAsyncData<{ user: AuthUser | null }>(
    'auth',
    () => request<{ user: AuthUser | null }>('/api/auth/me'),
    { default: () => ({ user: null }) },
  );

  const user = computed(() => data.value?.user ?? null);
  const pending = useState<boolean>('auth:pending', () => false);

  /** Merge keranjang guest ke keranjang user. Id hasil merge ditulis balik ke
   *  cookie keranjang, jadi badge header dan /keranjang langsung ikut. */
  async function mergeCart() {
    try {
      const res = await $fetch<{ data: Cart | null }>('/api/cart/merge', { method: 'POST' });
      if (res.data) cart.cartId.value = res.data.id;
    } catch {
      /* ponytail: merge best-effort — keranjang guest yang tidak pindah lebih
         ringan dari login yang gagal. Kalau keranjang jadi sumber kebenaran
         uang, hapus catch ini dan tampilkan error. */
    }
  }

  async function login(email: string, password: string) {
    pending.value = true;
    try {
      await $fetch('/api/auth/login', { method: 'POST', body: { email, password } });
      await mergeCart();
      await refresh();
    } finally {
      pending.value = false;
    }
  }

  async function register(email: string, password: string, displayName?: string) {
    pending.value = true;
    try {
      await $fetch('/api/auth/register', {
        method: 'POST',
        body: { email, password, display_name: displayName || null },
      });
      await mergeCart();
      await refresh();
    } finally {
      pending.value = false;
    }
  }

  async function logout() {
    pending.value = true;
    try {
      await $fetch('/api/auth/logout', { method: 'POST' });
      // Setelah keluar, keranjang guest baru — bukan keranjang user yang baru
      // saja ditinggalkan (yang sudah lenyap bersama sesinya).
      cart.reset();
      await refresh();
    } finally {
      pending.value = false;
    }
  }

  return { user, pending, login, register, logout, refresh };
}

/** Pesan Indonesia untuk `code` dari auth service. Kode yang tidak dikenal jatuh
 *  ke pesan service, bukan "terjadi kesalahan" generik: user harus tahu apakah
 *  passwordnya salah atau emailnya sudah dipakai. */
const MESSAGES: Record<string, string> = {
  invalid_credentials: 'Email atau password salah.',
  email_taken: 'Email ini sudah terdaftar. Coba masuk.',
  invalid_email: 'Format email tidak valid.',
  invalid_password: 'Password minimal 8 karakter.',
  too_many_attempts: 'Terlalu banyak percobaan. Coba lagi beberapa menit lagi.',
  google_not_configured: 'Login Google belum tersedia.',
  google_denied: 'Login Google dibatalkan.',
  unauthorized: 'Sesi kamu sudah berakhir. Silakan masuk lagi.',
};

export function authErrorMessage(e: unknown): string {
  const err = e as {
    data?: { error?: { code?: string; message?: string }; statusMessage?: string };
    statusMessage?: string;
  };
  const code = err.data?.error?.code;
  if (code && MESSAGES[code]) return MESSAGES[code];
  return err.data?.error?.message ?? err.data?.statusMessage ?? err.statusMessage ?? 'Gagal. Coba lagi.';
}
