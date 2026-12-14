// URL absolut untuk canonical/JSON-LD. `useRuntimeConfig` hanya boleh dipanggil
// di setup (di dalam resolver head, instance Nuxt sudah tidak ada -> 500), jadi
// base URL ditangkap sekali lalu dipakai sebagai closure.
export function useSiteUrl() {
  const base = (useRuntimeConfig().public.siteUrl as string).replace(/\/$/, '');
  // URL yang sudah absolut (foto Unsplash) diteruskan apa adanya — tanpa ini
  // og:image & JSON-LD produk jadi "https://sitehttps://images.unsplash.com/…".
  return (path: string) => (/^https?:\/\//.test(path) ? path : `${base}${path.startsWith('/') ? path : `/${path}`}`);
}
