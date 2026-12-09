// Catch-all BFF auth: /api/auth/{login,register,logout,google/start,google/callback}
// → http://auth:8084/api/v1/auth/*.
//
// Dua hal yang WAJIB lewat tanpa disentuh: header `cookie` permintaan (isi sesi
// `sid`) dan `Set-Cookie` respons (sesi dibuat di service). `proxyRequest` sudah
// memindahkan keduanya, termasuk memecah beberapa Set-Cookie sekaligus.
// `redirect: 'manual'` supaya 302 ke consent screen Google sampai ke browser,
// bukan diikuti di server (kalau diikuti, HTML Google yang kita layani).
//
// `/api/auth/me` dan `/api/auth/google-status` punya handler sendiri — rute
// statis menang atas catch-all di Nitro. Yang pertama mengubah 401 jadi
// `{user: null}`, yang kedua menjawab {available} tanpa cookie flow.
const PREFIX = '/api/auth';
const SERVICE_PATH = '/auth';

export default defineEventHandler((event) => {
  const target = serviceUrl(event, 'auth') + SERVICE_PATH + event.path.slice(PREFIX.length);
  return proxyRequest(event, target, { fetchOptions: { redirect: 'manual' } });
});
