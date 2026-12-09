<template>
  <svg
    class="inline-block size-[1em] shrink-0"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path v-for="(d, i) in paths" :key="i" :d="d" :fill="filled ? 'currentColor' : 'none'" />
  </svg>
</template>

<script setup lang="ts">
// Ikon inline, bukan @nuxt/icon: pod klaster tidak punya egress ke Iconify, dan
// ikon yang gagal dimuat = tombol tanpa makna. Set-nya kecil dan tetap.
const props = defineProps<{ name: IconName }>();

type IconName =
  | 'star'
  | 'check'
  | 'truck'
  | 'refresh'
  | 'shield'
  | 'cod'
  | 'instagram'
  | 'tiktok'
  | 'whatsapp'
  | 'cart'
  | 'search'
  | 'trash'
  | 'plus'
  | 'minus'
  | 'arrow-left'
  | 'arrow-right'
  | 'chevron-down'
  | 'menu'
  | 'ruler'
  | 'user'
  | 'mail';

const ICONS: Record<IconName, string[]> = {
  star: ['M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.2-5.9 3.2 1.2-6.5L2.5 9.4l6.6-.9z'],
  check: ['M4 12.5l5 5L20 6.5'],
  truck: ['M1 4h12v12H1z', 'M13 9h4l3 3v4h-7', 'M5 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', 'M18 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4z'],
  refresh: ['M3 12a9 9 0 1 0 3-6.7L3 8', 'M3 3v5h5'],
  shield: ['M12 2l7 4v6c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z', 'M9 12l2 2 4-4'],
  cod: ['M2 6h20v12H2z', 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', 'M6 12h.01', 'M18 12h.01'],
  instagram: ['M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z', 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', 'M17.5 6.5h.01'],
  tiktok: ['M14 3v10.5a3.5 3.5 0 1 1-3.5-3.5', 'M14 3c.4 2.4 2 4 4.5 4.3'],
  whatsapp: ['M20.5 11.6a8.5 8.5 0 0 1-12.6 7.5L3.5 20.5l1.4-4.3A8.5 8.5 0 1 1 20.5 11.6z', 'M8.8 8.4c-.4 1.6.3 3.4 1.9 4.9 1.5 1.5 3.3 2.2 4.9 1.8'],
  cart: ['M2.5 3h2.2l2.4 12.2h11l2-8.6H6', 'M9 20a1.2 1.2 0 1 0 0-2.4A1.2 1.2 0 0 0 9 20z', 'M18 20a1.2 1.2 0 1 0 0-2.4A1.2 1.2 0 0 0 18 20z'],
  search: ['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z', 'M21 21l-4.3-4.3'],
  trash: ['M4 7h16', 'M9 7V4h6v3', 'M6 7l1 13h10l1-13', 'M10 11v6', 'M14 11v6'],
  plus: ['M12 5v14', 'M5 12h14'],
  minus: ['M5 12h14'],
  'arrow-left': ['M19 12H5', 'M11 18l-6-6 6-6'],
  'arrow-right': ['M5 12h14', 'M13 6l6 6-6 6'],
  'chevron-down': ['M6 9l6 6 6-6'],
  menu: ['M4 7h16', 'M4 12h16', 'M4 17h16'],
  ruler: ['M3 9h18v6H3z', 'M7 9v3', 'M11 9v3', 'M15 9v3', 'M19 9v3'],
  // Kepala + bahu, bukan siluet penuh: terbaca di 20px.
  user: ['M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', 'M4 21a8 8 0 0 1 16 0'],
  mail: ['M2 5h20v14H2z', 'M2 6l10 7 10-7'],
};

const paths = computed(() => ICONS[props.name] ?? []);
const filled = computed(() => props.name === 'star');
</script>
