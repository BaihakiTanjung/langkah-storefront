<template>
  <div class="container-langkah py-8">
    <h1 class="text-[22px] font-bold leading-7 tracking-[-0.02em] text-text">Keranjang</h1>

    <!-- Tamu tidak punya keranjang: menampilkan "keranjang kosong" ke orang yang
         belum login hanya membingungkan. Ajak masuk dulu; logika keranjang di
         bawah tidak diubah sama sekali. -->
    <div v-if="!user" class="mt-6">
      <EmptyState
        title="Masuk untuk melihat keranjang"
        description="Keranjang terikat ke akunmu, jadi masuk dulu supaya isinya bisa disimpan dan di-checkout."
        to="/masuk"
        action="Masuk"
      />
    </div>

    <div v-else-if="!items.length" class="mt-6">
      <EmptyState
        title="Keranjang masih kosong"
        description="Pilih sepatu atau sandal dulu, lalu kembali ke sini untuk checkout."
        to="/produk"
      />
    </div>

    <div v-else class="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
      <div>
        <ul class="m-0 list-none divide-y divide-border p-0">
          <CartLine
            v-for="i in items"
            :key="i.sku"
            :item="i"
            @qty="onQty"
            @remove="onRemove"
          />
        </ul>
        <NuxtLink to="/produk" class="mt-4 inline-flex items-center gap-1 text-[13px] text-muted no-underline hover:text-text">
          <UiIcon name="arrow-left" class="size-4" /> Lanjut belanja
        </NuxtLink>
      </div>

      <aside class="lg:sticky lg:top-24 lg:self-start">
        <CartSummary :items="items" :subtotal="subtotal" />
        <UiButton to="/checkout" size="lg" block class="mt-3">Lanjut ke checkout</UiButton>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
const { user } = useAuth();
const cart = useCart();
const { items, subtotal, setQty, remove } = cart;
const busy = ref('');

async function onQty(sku: string, qty: number) {
  busy.value = sku;
  try {
    await setQty(sku, qty);
  } finally {
    busy.value = '';
  }
}

async function onRemove(sku: string) {
  busy.value = sku;
  try {
    await remove(sku);
  } finally {
    busy.value = '';
  }
}

// /keranjang dan /checkout tidak boleh masuk indeks: isinya per-pengunjung.
useSeoMeta({ title: 'Keranjang — Langkah', robots: 'noindex, nofollow' });
</script>
