<template>
  <section aria-labelledby="ukuran-title" class="rounded-lg border border-border bg-surface p-4">
    <div class="flex items-center justify-between gap-3">
      <h2 id="ukuran-title" class="font-display text-base font-semibold text-text">Panduan ukuran</h2>
      <UiButton variant="ghost" size="sm" @click="open = true">
        <UiIcon name="ruler" /> Tabel
      </UiButton>
    </div>
    <p class="mt-2 text-sm text-muted">
      Ukur kaki dalam sentimeter, lalu pilih baris yang paling dekat. Jika di antara dua ukuran,
      ambil yang lebih besar.
    </p>

    <UModal v-model:open="open" title="Tabel ukuran kaki">
      <template #body>
        <UTable :data="rows" :columns="columns" />
      </template>
    </UModal>
  </section>
</template>

<script setup lang="ts">
// ponytail: tabel statis. Sumber sebenarnya (catalog.size_charts) belum punya
// endpoint publik; ganti `rows` dengan useFetch('/api/size-chart') saat ada.
const open = ref(false);
const rows = [
  { eu: '36', cm: '22.5' },
  { eu: '37', cm: '23.3' },
  { eu: '38', cm: '24.1' },
  { eu: '39', cm: '24.8' },
  { eu: '40', cm: '25.6' },
  { eu: '41', cm: '26.4' },
  { eu: '42', cm: '27.2' },
  { eu: '43', cm: '28.0' },
  { eu: '44', cm: '28.8' },
];
const columns = [
  { accessorKey: 'eu', header: 'EU' },
  { accessorKey: 'cm', header: 'Panjang kaki (cm)' },
];
</script>
