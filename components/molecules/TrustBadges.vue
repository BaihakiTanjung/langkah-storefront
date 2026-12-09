<template>
  <!-- Dipakai panel beli /produk/[slug] (§6 says delete; it is still imported
       there, so it stays and only gets restyled). -->
  <ul class="m-0 grid list-none grid-cols-2 gap-3 p-0">
    <li v-for="t in items" :key="t.title" class="flex items-start gap-2">
      <UiIcon :name="t.icon" class="mt-0.5 size-4 shrink-0 text-highlight" />
      <div>
        <p class="text-[13px] font-semibold leading-[18px] text-text">{{ t.title }}</p>
        <p class="text-[11px] leading-4 text-muted">{{ t.note }}</p>
      </div>
    </li>
  </ul>
</template>

<script setup lang="ts">
// Value props = janji toko. Tidak ada yang dikarang: ongkir & retur ada di
// kebijakan, COD ada di metode bayar.
const items = [
  { icon: 'cod', title: 'Bayar di Tempat', note: 'COD tersedia' },
  { icon: 'truck', title: 'Gratis Ongkir', note: 'Min. Rp 200.000' },
  { icon: 'refresh', title: 'Retur 30 Hari', note: 'Tukar ukuran' },
  { icon: 'shield', title: 'Garansi Original', note: '100% asli' },
] as const;
</script>
