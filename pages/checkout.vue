<template>
  <CheckoutTemplate>
    <!-- h1 comes from CheckoutTemplate; a second one here made /checkout ship two. -->
    <div v-if="!items.length" class="max-w-xl space-y-4">
      <EmptyState
        title="Tidak ada yang bisa di-checkout"
        description="Keranjang kamu kosong. Pilih produk dulu sebelum membuat pesanan."
        to="/produk"
      />
    </div>

    <CheckoutForm v-else :items="items" :subtotal="subtotal" />

    <template #summary>
      <CartSummary :items="items" :subtotal="subtotal" />
      <p class="mt-3 text-xs text-muted">
        Harga final dihitung ulang dari katalog saat pesanan dibuat, jadi tidak mungkin berbeda
        dari yang tampil di sini.
      </p>
    </template>
  </CheckoutTemplate>
</template>

<script setup lang="ts">
// Tamu tidak boleh mengisi form checkout. Middleware anonim (tanpa file baru)
// jalan di server pada load pertama; `refresh()` di sana memakai cookie `sid`
// lewat useRequestFetch, jadi user yang sudah login tidak ikut ditolak.
// ponytail: guard ini bergantung pada state auth yang dipakai header; kalau
// `useAuth` nanti dijadikan lazy, satu frame form bisa sempat dirender sebelum
// redirect — tambahkan `await` pada data auth-nya di sini.
definePageMeta({
  middleware: async () => {
    const { user, refresh } = useAuth();
    if (!user.value) {
      await refresh();
      if (!user.value) return navigateTo('/masuk');
    }
  },
});

const { items, subtotal, refresh } = useCart();

// Keranjang bisa berubah di tab lain; muat ulang saat halaman dibuka supaya
// ringkasan tidak pernah menampilkan snapshot lama.
onMounted(() => refresh());

useSeoMeta({ title: 'Checkout — Langkah', robots: 'noindex, nofollow' });
</script>
