// URL absolut untuk canonical/JSON-LD. `useRuntimeConfig` hanya boleh dipanggil
// di setup (di dalam resolver head, instance Nuxt sudah tidak ada -> 500), jadi
// base URL ditangkap sekali lalu dipakai sebagai closure.
export function useSiteUrl() {
  const base = (useRuntimeConfig().public.siteUrl as string).replace(/\/$/, '');
  // URL absolut (CDN luar) diteruskan apa adanya — tanpa ini og:image &
  // JSON-LD produk jadi "https://sitehttps://…". Ilustrasi produk sendiri
  // relatif (/products/<slug>.svg), jadi jalur absolut hanya untuk CDN luar.
  return (path: string) => (/^https?:\/\//.test(path) ? path : `${base}${path.startsWith('/') ? path : `/${path}`}`);
}
