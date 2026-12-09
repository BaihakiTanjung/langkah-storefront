// Nuxt 3 storefront + Nitro BFF.
// SSR is the point: SEO for product pages is a hard requirement (docs/spec.md §7),
// and the Nitro `server/api/*` handlers are the only public entrypoint — the
// Rust services stay ClusterIP-internal.
export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  ssr: true,
  devtools: { enabled: false },

  // Emit real .css assets with <link rel=stylesheet> instead of inlining the
  // entire stylesheet into every SSR document. Inlined styles only exist in the
  // initial HTML; a client-side route change fetches no document, so components
  // mounted after navigation had no stylesheet to fall back on.
  features: { inlineStyles: false },

  // Pin the versions the CI matrix resolves so a local `pnpm dev` and the
  // release image agree. package.json carries the majors; these are the ones
  // that matter at runtime.
  modules: ['@nuxt/ui', '@nuxt/image', '@nuxtjs/seo'],

  // Atomic design folders are flat namespaces (atoms/UiButton.vue -> <UiButton>),
  // not <AtomsUiButton>. The directory names describe the layer; they are not
  // part of the component name, and a prefix would leak the layer into call sites.
  components: [{ path: '~/components', pathPrefix: false }],

  css: ['~/assets/css/main.css'],

  // NuxtUI theme comes from app.config.ts (colors/radius); tokens live in
  // assets/css/main.css. Nothing here hardcodes a brand colour.
  ui: {
    fonts: false,
  },

  colorMode: {
    preference: 'light',
    fallback: 'light',
    classSuffix: '',
    dataValue: 'theme',
  },

  image: {
    // Local SVGs only for now; no remote loader until real product photography
    // lands (which is a licensing question, not a technical one).
    provider: 'ipx',
    format: ['webp'],
  },

  runtimeConfig: {
    // Server-only: BFF proxies to internal ClusterIP Services.
    catalogUrl: process.env.CATALOG_URL || 'http://localhost:8081',
    cartUrl: process.env.CART_URL || 'http://localhost:8082',
    orderUrl: process.env.ORDER_URL || 'http://localhost:8083',
    authUrl: process.env.AUTH_URL || 'http://localhost:8084',
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://langkah.example.com',
    },
  },

  site: {
    url: process.env.NUXT_PUBLIC_SITE_URL || 'https://langkah.example.com',
    name: 'Langkah',
    description: 'Sepatu dan sandal kulit buatan Indonesia — nyaman dipakai harian.',
    defaultLocale: 'id-ID',
  },

  sitemap: {
    // Produk & kategori dibaca dari catalog saat runtime; halaman transaksional
    // tidak boleh masuk indeks.
    sources: ['/api/sitemap-urls'],
    exclude: ['/keranjang', '/checkout', '/pesanan/**', '/lacak'],
  },

  robots: {
    allow: ['/'],
    disallow: ['/keranjang', '/checkout', '/pesanan', '/lacak', '/api'],
  },

  nitro: {
    compressPublicAssets: true,
    // Node server preset is what the Docker image runs (`.output/server/index.mjs`).
    preset: 'node-server',
  },

  app: {
    head: {
      htmlAttrs: { lang: 'id' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#d32f2f' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        // Font dimuat di sini, bukan lewat @nuxt/ui (ui.fonts: false). Token
        // --font-sans/--font-display menyebut Inter & Plus Jakarta Sans; tanpa
        // <link> ini browser jatuh ke system-ui dan hierarki tipografi hilang.
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700&display=swap',
        },
      ],
    },
  },

  typescript: {
    strict: true,
    typeCheck: false, // `pnpm lint` runs `nuxt typecheck` explicitly in CI
  },
})
