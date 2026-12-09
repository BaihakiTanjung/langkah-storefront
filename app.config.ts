/**
 * NuxtUI configuration for Langkah.
 *
 * Nilai warna di sini WAJIB mengacu ke token di assets/css/main.css.
 * NuxtUI menghasilkan utility class, token tetap sumber kebenaran tunggal.
 */
export default defineAppConfig({
  ui: {
    // Aksen tunggal: merah #d32f2f. Putih + hitam + merah, v2. Bukan multi-brand.
    // "primary" — bukan nama warna apa pun — karena @nuxt/ui meresolve nama ini
    // lewat tailwindcss/colors: nama tak dikenal menghasilkan var(--color-<nama>-600, )
    // = kosong (primary jadi tanpa warna). Dengan "primary" ia memetakan ke ramp
    // --color-primary-* yang kita definisikan sendiri di assets/css/main.css.
    colors: {
      primary: "primary",
      neutral: "stone",
      success: "green",
      warning: "amber",
      error: "red",
      info: "blue",
    },
    // Radius produk: 10px default — cukup lembut untuk mobile, tidak "bubble".
    radius: "md",
    // Font dimuat lewat <link> di app.vue; nama family = token.
    fonts: {
      sans: "Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif",
      display: "Plus Jakarta Sans, Inter, ui-sans-serif, system-ui, sans-serif",
    },
    button: {
      slots: {
        // Radius dari token `radius: "md"` (10px). Slot base TIDAK menimpa radius:
        // menambah rounded-lg di pemanggil akan kalah urutan CSS. Tinggi 44px tetap
        // dari min-h-11 di UiButton.
        base: "rounded-md font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
      },
      defaultVariants: {
        size: "md",
        color: "primary",
      },
    },
    card: {
      slots: {
        root: "rounded-lg border border-default bg-surface overflow-hidden",
      },
    },
    badge: {
      defaultVariants: {
        size: "sm",
      },
    },
  },
});
