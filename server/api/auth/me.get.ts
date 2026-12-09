// `GET /api/auth/me` — dipanggil setiap render halaman, termasuk halaman publik.
// Karena itu 401 dari auth service diterjemahkan jadi 200 `{user: null}`: header
// tidak boleh memicu error di beranda hanya karena pengunjung belum login.
// Satu bentuk respons selamanya (`user` bisa null), bukan dua bentuk berbeda.
import type { AuthUser } from '~/types/api';

export default defineEventHandler(async (event): Promise<{ user: AuthUser | null }> => {
  try {
    const res = await upstream<{ data: { user: AuthUser } }>(event, 'auth', '/auth/me', {
      headers: { cookie: getRequestHeader(event, 'cookie') ?? '' },
    });
    return { user: res.data.user };
  } catch {
    return { user: null };
  }
});
