<template>
  <!-- §3.9: 64px desktop / 56px mobile, keduanya di atas floor 44. Label teks
       terlihat supaya terbaca sebagai kanal customer care, bukan ikon misterius.
       Pill hanya ≥md: di 375px pill mengambang permanen di atas konten saat
       scroll, dan FAB-nya sudah punya aria-label. Teks di bawah ikon tidak
       dipakai — tidak muat di dalam FAB bulat 56px.
       Tanpa hover:scale — FAB yang bergerak di bawah kursor = miss-tap. -->
  <div
    class="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 flex items-center gap-2"
    :class="offset"
  >
    <span
      class="hidden rounded-full bg-surface px-3 py-2 text-[13px] font-semibold leading-4 text-text shadow-md md:inline-block"
      aria-hidden="true"
    >Butuh bantuan?</span>
    <a
      :href="href"
      class="grid size-14 place-items-center rounded-full bg-[#15803d] text-white shadow-lg transition-colors hover:bg-[#116b33] md:size-16"
      aria-label="Chat dengan Langkah lewat WhatsApp"
      target="_blank"
      rel="noopener"
    >
      <UiIcon name="whatsapp" class="size-7 md:size-8" />
    </a>
  </div>
</template>

<script setup lang="ts">
// Keranjang & checkout punya sticky summary bar; FAB naik supaya tidak menutupinya.
const route = useRoute();
const offset = computed(() =>
  route.path === '/keranjang' || route.path === '/checkout'
    ? 'bottom-[calc(5rem+env(safe-area-inset-bottom))]'
    : '',
);

// Satu-satunya kanal chat yang benar-benar ada. Bukan tombol palsu.
const href = 'https://wa.me/622112345678';
</script>
