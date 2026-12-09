<template>
  <div class="container-langkah max-w-3xl py-8">
    <div class="mb-5 rounded-xl border border-success-soft bg-success-soft px-4 py-3">
      <p class="text-[14px] font-bold leading-5 text-text">Pesanan berhasil dibuat</p>
      <p class="text-[13px] leading-[18px] text-muted">Simpan nomor pesanan ini untuk melacak status pengiriman.</p>
    </div>

    <OrderSummary :order="order" :payment="payment" />

    <div class="mt-6 flex flex-wrap gap-3">
      <UiButton to="/produk" variant="outline">Lanjut belanja</UiButton>
      <UiButton to="/lacak" variant="ghost">Lacak pesanan</UiButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Order, PaymentInstructions } from '~/types/api';

const route = useRoute();
const orderNo = computed(() => String(route.params.order_no));

const { data: env } = await useFetch<{ data: Order }>(`/api/orders/${orderNo.value}`);
if (!env.value?.data) {
  throw createError({ statusCode: 404, statusMessage: 'Pesanan tidak ditemukan' });
}
const order = computed(() => env.value!.data);

// VA hanya ada di sessionStorage klien; render-nya setelah hydration supaya
// tidak pernah ikut ke HTML server.
const payment = ref<PaymentInstructions | null>(null);
onMounted(() => {
  payment.value = usePayment().load(orderNo.value);
});

useSeoMeta({ title: () => `Pesanan ${orderNo.value} — Langkah`, robots: 'noindex, nofollow' });
</script>
