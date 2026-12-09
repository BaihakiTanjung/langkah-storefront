<template>
  <!-- Satu blok bantuan. Tiga janji yang tadinya tercerai di dua BannerCard
       sekarang satu section; ikon dari UiIcon (tanpa ikon baru). -->
  <section :aria-labelledby="titleId" class="rounded-[20px] border border-border bg-surface p-5 lg:p-6">
    <h2 :id="titleId" class="text-[16px] font-bold leading-6 text-text">Bantuan</h2>
    <ul class="m-0 mt-4 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-3">
      <li v-for="item in items" :key="item.title">
        <NuxtLink :to="item.to" class="group flex min-h-11 items-start gap-3 no-underline">
          <span class="grid size-10 shrink-0 place-items-center rounded-full bg-highlight-soft">
            <UiIcon :name="item.icon" class="size-5 text-highlight" />
          </span>
          <span class="flex flex-col">
            <span class="text-[14px] font-semibold leading-5 text-text group-hover:underline">{{ item.title }}</span>
            <span class="text-[12px] leading-4 text-muted">{{ item.note }}</span>
          </span>
        </NuxtLink>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
// Tujuan tautan = halaman yang benar-benar ada. Gratis ongkir & pengiriman
// tidak punya halaman sendiri; /lacak satu-satunya halaman info.
const titleId = 'bantuan-langkah';

const items = [
  { icon: 'ruler', title: 'Cari ukuranmu', note: 'Panduan ukuran di tiap produk', to: '/produk' },
  { icon: 'truck', title: 'Gratis ongkir', note: 'Min. Rp 200.000', to: '/lacak' },
  { icon: 'shield', title: 'Kirim ke seluruh Indonesia', note: 'Kurir rekanan, COD tersedia', to: '/lacak' },
] as const;
</script>
