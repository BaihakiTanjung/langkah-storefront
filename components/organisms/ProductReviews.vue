<template>
  <section aria-labelledby="ulasan-title">
    <h2 id="ulasan-title" class="font-display text-lg font-semibold text-text">Ulasan pembeli</h2>
    <!-- Tidak ada endpoint ulasan dan tidak ada rating di schema catalog.
         Mengarang testimoni = risiko manual action Google; jadi section ini
         menyatakan apa adanya, bukan placeholder bintang palsu. -->
    <p class="mt-2 text-sm text-muted">
      Ulasan belum tersedia. Setiap pesanan yang selesai akan bisa dinilai di sini.
    </p>
    <UiRating class="mt-3" :value="0" />
  </section>
</template>
