<template>
  <!-- §6: panel rounded-xl bergaris rambut, tanpa shadow. -->
  <aside aria-labelledby="ringkasan-title" class="rounded-xl border border-border bg-surface p-4">
    <h2 id="ringkasan-title" class="text-[14px] font-bold leading-5 text-text">Ringkasan pesanan</h2>
    <ul class="m-0 mt-3 list-none divide-y divide-border p-0">
      <li v-for="i in items" :key="i.sku" class="flex justify-between gap-2 py-2 text-[13px] leading-[18px]">
        <span class="min-w-0">
          <span class="block truncate text-text">{{ i.name }}</span>
          <span class="text-[12px] leading-4 text-muted">
            <span v-if="i.size">{{ i.size }}</span>
            <span v-if="i.size && i.color"> · </span>
            <span v-if="i.color">{{ i.color }}</span>
            · {{ i.qty }}×
          </span>
        </span>
        <span class="whitespace-nowrap tabular-nums text-text">{{ formatRupiah(i.price * i.qty) }}</span>
      </li>
    </ul>
    <dl class="m-0 mt-3 space-y-2 border-t border-border pt-3 text-[13px] leading-[18px]">
      <div class="flex justify-between">
        <dt class="text-muted">Subtotal</dt>
        <dd class="m-0 tabular-nums text-text">{{ formatRupiah(subtotal) }}</dd>
      </div>
      <div class="flex justify-between">
        <dt class="text-muted">Ongkir</dt>
        <dd class="m-0 tabular-nums text-text">{{ shipping === 0 ? 'Gratis' : formatRupiah(shipping) }}</dd>
      </div>
      <div class="flex justify-between border-t border-border pt-2 text-[14px] font-bold">
        <dt class="text-text">Total</dt>
        <dd class="m-0 tabular-nums text-text">{{ formatRupiah(subtotal + shipping) }}</dd>
      </div>
    </dl>
  </aside>
</template>

<script setup lang="ts">
import type { CartItem } from '~/types/api';

withDefaults(defineProps<{ items: CartItem[]; subtotal: number; shipping?: number }>(), {
  shipping: 0,
});
</script>
