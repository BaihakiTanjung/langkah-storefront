// Beranda tidak punya listing: `/?q=x` cuma memuat ulang beranda, jadi query
// yang dibagikan/di-bookmark tidak pernah menampilkan hasil. /produk satu-satunya
// halaman yang membaca `q`; arahkan ke sana, parameter lain ikut dipindahkan.
export default defineNuxtRouteMiddleware((to) => {
  if (to.path === '/' && to.query.q) return navigateTo({ path: '/produk', query: to.query });
});
