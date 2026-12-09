<template>
  <div class="container-langkah max-w-[520px] py-8">
    <h1 class="text-[22px] font-bold leading-7 tracking-[-0.02em] text-text">Lacak pesanan</h1>
    <p class="mt-1 text-[13px] leading-[18px] text-muted">
      Masukkan nomor pesanan (contoh LK-20261206-0001) atau nomor HP yang dipakai saat checkout.
    </p>

    <form class="mt-5 flex flex-col gap-2 sm:flex-row" @submit.prevent="track">
      <label for="lacak" class="sr-only">Nomor pesanan atau nomor HP</label>
      <input
        id="lacak"
        v-model="query"
        type="text"
        required
        autocomplete="off"
        placeholder="LK-20261206-0001 atau 08123456789"
        class="h-11 w-full rounded-lg border border-border-input bg-surface px-3 text-base text-text placeholder:text-muted focus-visible:outline-none"
      />
      <UiButton type="submit" :loading="pending">Lacak</UiButton>
    </form>

    <p v-if="error" class="mt-4 rounded-lg bg-error-soft px-3 py-2 text-[13px] text-error" role="alert">
      {{ error }}
    </p>

    <div v-if="results.length" class="mt-6 space-y-4">
      <NuxtLink
        v-for="o in results"
        :key="o.order_no"
        :to="`/pesanan/${o.order_no}`"
        class="block rounded-xl border border-border bg-surface p-4 no-underline hover:border-text"
      >
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-[13px] font-semibold text-text">{{ o.order_no }}</span>
          <UiBadge :color="o.status === 'delivered' ? 'success' : 'info'">{{ o.status }}</UiBadge>
        </div>
        <p class="mt-1 text-[12px] leading-4 text-muted">
          {{ formatDate(o.created_at) }} · {{ o.items.length }} produk · {{ formatRupiah(o.total) }}
        </p>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Order } from '~/types/api';

const query = ref('');
const results = ref<Order[]>([]);
const error = ref('');
const pending = ref(false);

async function track() {
  error.value = '';
  results.value = [];
  const q = query.value.trim();
  if (!q) return;
  pending.value = true;
  try {
    // Nomor pesanan = satu endpoint; selain itu dianggap nomor HP (endpoint
    // riwayat). Tidak ada pencarian "semua pesanan" — itu data pelanggan lain.
    if (/^LK-/i.test(q)) {
      const res = await $fetch<{ data: Order }>(`/api/orders/${encodeURIComponent(q.toUpperCase())}`);
      results.value = [res.data];
    } else {
      const res = await $fetch<{ data: Order[] }>(`/api/orders?phone=${encodeURIComponent(q)}`);
      results.value = res.data;
      if (!results.value.length) error.value = 'Tidak ada pesanan untuk nomor itu.';
    }
  } catch (e) {
    const err = e as { data?: { statusMessage?: string }; statusMessage?: string };
    error.value = err.data?.statusMessage ?? err.statusMessage ?? 'Pesanan tidak ditemukan.';
  } finally {
    pending.value = false;
  }
}

useSeoMeta({
  title: 'Lacak pesanan — Langkah',
  description: 'Cek status pesanan Langkah dengan nomor pesanan atau nomor HP.',
  robots: 'noindex, follow',
});
</script>
