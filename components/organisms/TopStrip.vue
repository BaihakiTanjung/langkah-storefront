<template>
  <!-- §3.1: full-bleed hitam, tiga zona. Tanpa tombol tutup (butuh state
       localStorage yang tidak ada). Strip 44px, bukan 32: §7.3 minta tap target
       44 dan strip ini selalu di y=0, jadi anchor 44 yang overflow ke atas
       kehilangan 12px ke tepi viewport (terukur: effH 32). Satu-satunya cara
       mencapai 44 adalah menaikkan stripnya. -->
  <div class="bg-[#000000] text-white">
    <div class="container-langkah flex h-11 items-center justify-between gap-4 text-[12px] font-medium uppercase leading-4 tracking-[0.12em]">
      <div class="hidden items-center gap-3 sm:flex" aria-label="Media sosial Langkah">
        <a
          v-for="s in socials"
          :key="s.label"
          :href="s.href"
          class="grid size-11 place-items-center text-[#d4d4d4] hover:text-white"
          :aria-label="s.label"
          rel="noopener"
        >
          <UiIcon :name="s.icon" class="text-base" />
        </a>
      </div>

      <p class="max-w-[240px] truncate text-center sm:max-w-none">
        Gratis ongkir se-Indonesia untuk pembelian di atas Rp 200.000
      </p>

      <NuxtLink
        to="/lacak"
        class="hidden items-center gap-1.5 text-[#d4d4d4] no-underline hover:text-white sm:flex"
      >
        Pusat Bantuan
        <UiIcon name="mail" class="text-base" />
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
const socials = [
  { label: 'Instagram Langkah', href: 'https://instagram.com/', icon: 'instagram' },
  { label: 'TikTok Langkah', href: 'https://tiktok.com/', icon: 'tiktok' },
] as const;
</script>
