# Langkah Storefront

Storefront **Nuxt 3** (SSR + Nitro BFF) untuk toko sepatu & sandal kulit Langkah.
Ini repo storefront saja; backend Rust ada di
[`langkah-api`](https://github.com/BaihakiTanjung/langkah-api).

Nitro `server/api/*` adalah satu-satunya pintu publik — service Rust tetap
ClusterIP-internal dan dipanggil dari server, bukan dari browser.

## Dev

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm lint         # nuxt typecheck
pnpm build        # .output/server/index.mjs
```

Butuh Node `^20.19.0 || >=22.12.0` dan pnpm 9 (`corepack enable`).

## Env

Runtime (server-only, tidak pernah masuk bundle client):

| Var | Default | Keterangan |
|---|---|---|
| `CATALOG_URL` | `http://localhost:8081` | catalog service |
| `CART_URL` | `http://localhost:8082` | cart service |
| `ORDER_URL` | `http://localhost:8083` | order service |
| `AUTH_URL` | `http://localhost:8084` | auth service (Google OAuth) |
| `NUXT_PUBLIC_SITE_URL` | `https://langkah.example.com` | canonical URL untuk SEO/sitemap |

Lokal: jalankan `langkah-api` (port 8081–8084) atau arahkan ke service
ClusterIP lewat port-forward. Tanpa upstream, halaman render tapi data kosong.

## Docker

```bash
docker build -t langkah-storefront .
```

Konteks build = root repo ini. Image publish ke
`ghcr.io/baihakitanjung/langkah-storefront:sha-<sha7>`.

## Deploy

`.github/workflows/release.yml` build+push image, lalu pin tag image di
`k3s-manifest/apps/langkah/web.yaml` (Fleet yang roll). Butuh secret
`MANIFEST_SSH_KEY` di repo ini.
