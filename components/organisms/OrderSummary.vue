<template>
  <!-- §6 /pesanan/[order_no]: panel rounded-xl bergaris rambut, badge semantik §4.8. -->
  <section aria-labelledby="pesanan-title" class="rounded-xl border border-border bg-surface p-4">
    <header class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h1 id="pesanan-title" class="text-[18px] font-bold leading-6 tracking-[-0.01em] text-text">Pesanan {{ order.order_no }}</h1>
        <p class="text-[12px] leading-4 text-muted">Dibuat {{ formatDate(order.created_at) }}</p>
      </div>
      <UiBadge :color="statusColor">{{ statusLabel }}</UiBadge>
    </header>

    <div v-if="payment" class="mt-4 rounded-lg border border-primary-200 bg-primary-soft p-3">
      <p class="text-[13px] font-semibold leading-[18px] text-text">Instruksi pembayaran</p>
      <p class="mt-1 text-[13px] leading-[18px] text-muted">
        Transfer {{ formatRupiah(payment.amount) }} ke {{ payment.bank }} VA
        <strong class="tabular-nums text-text">{{ payment.va_number }}</strong>
        a.n. {{ payment.account_name }} dalam {{ payment.expires_in_minutes }} menit.
      </p>
    </div>

    <ul class="m-0 mt-4 list-none divide-y divide-border p-0">
      <li v-for="l in order.items" :key="l.sku" class="flex justify-between gap-3 py-2 text-[13px] leading-[18px]">
        <span class="min-w-0">
          <NuxtLink :to="`/produk/${l.product_slug}`" class="block truncate text-text no-underline hover:underline">
            {{ l.name }}
          </NuxtLink>
          <span class="text-[12px] leading-4 text-muted">
            <span v-if="l.size">{{ l.size }}</span>
            <span v-if="l.size && l.color"> · </span>
            <span v-if="l.color">{{ l.color }}</span>
            · {{ l.qty }}× {{ formatRupiah(l.unit_price) }}
          </span>
        </span>
        <span class="whitespace-nowrap tabular-nums text-text">{{ formatRupiah(l.line_total) }}</span>
      </li>
    </ul>

    <dl class="m-0 mt-3 space-y-2 border-t border-border pt-3 text-[13px] leading-[18px]">
      <div class="flex justify-between"><dt class="text-muted">Subtotal</dt><dd class="m-0 tabular-nums text-text">{{ formatRupiah(order.subtotal) }}</dd></div>
      <div class="flex justify-between"><dt class="text-muted">Ongkir</dt><dd class="m-0 tabular-nums text-text">{{ order.shipping_cost ? formatRupiah(order.shipping_cost) : 'Gratis' }}</dd></div>
      <div class="flex justify-between border-t border-border pt-2 text-[14px] font-bold"><dt class="text-text">Total</dt><dd class="m-0 tabular-nums text-text">{{ formatRupiah(order.total) }}</dd></div>
    </dl>

    <div class="mt-4 border-t border-border pt-3 text-[13px] leading-[18px] text-muted">
      <p class="font-medium text-text">Dikirim ke</p>
      <p>{{ order.customer_name }} · {{ order.customer_phone }}</p>
      <p>{{ order.ship_address }}, {{ order.ship_city }} {{ order.ship_postal }}</p>
      <p v-if="order.note" class="mt-1 italic">“{{ order.note }}”</p>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Order, PaymentInstructions } from '~/types/api';

const props = defineProps<{ order: Order; payment?: PaymentInstructions | null }>();

const LABELS: Record<string, string> = {
  pending: 'Menunggu pembayaran',
  paid: 'Sudah dibayar',
  packed: 'Dikemas',
  shipped: 'Dikirim',
  delivered: 'Diterima',
  cancelled: 'Dibatalkan',
  refunded: 'Dikembalikan',
};
const statusLabel = computed(() => LABELS[props.order.status] ?? props.order.status);
const statusColor = computed(() => {
  if (props.order.status === 'cancelled' || props.order.status === 'refunded') return 'error' as const;
  if (props.order.status === 'delivered') return 'success' as const;
  if (props.order.status === 'pending') return 'warning' as const;
  return 'info' as const;
});
</script>
