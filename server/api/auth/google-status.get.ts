// `GET /api/auth/google-status` → { available }.
//
// Tombol "Lanjutkan dengan Google" tidak boleh ada kalau owner belum memasang
// kredensial: service membalas 503 `google_not_configured`, dan tombol yang
// diklik lalu error 500 adalah bug UX. Probe dijalankan di server sekali saat
// SSR halaman auth, bukan saat klik.
//
// `redirect: 'manual'` supaya 302 ke consent screen Google tidak diikuti di
// sini. Cookie flow yang ikut ter-set di probe ini dibuang — klik sungguhan
// menerbitkan state baru.
const PREFIX = '/api/auth';

export default defineEventHandler(async (event): Promise<{ available: boolean }> => {
  try {
    const res = await $fetch.raw(`${serviceUrl(event, 'auth')}/auth/google/start`, {
      redirect: 'manual',
      retry: 0,
      signal: AbortSignal.timeout(5000),
      ignoreResponseError: true,
    });
    return { available: res.status !== 503 };
  } catch {
    return { available: false };
  }
});
