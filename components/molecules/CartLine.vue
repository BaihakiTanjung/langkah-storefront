<template>
  <!-- §6 /keranjang: baris dipisah hairline (divide-y di parent), tanpa border
       kartu. Hapus = afordans merah, satu dari empat tempat merah di v2. -->
  <li class="flex gap-3 py-4">
    <NuxtLink
      :to="`/produk/${item.product_slug}`"
      class="size-20 shrink-0 overflow-hidden rounded-xl bg-surface-sunken"
    >
      <img
        :src="image"
        :alt="`Foto produk ${item.name}`"
        width="160"
        height="160"
        loading="lazy"
        decoding="async"
        class="size-full object-contain"
      />
    </NuxtLink>

    <div class="flex min-w-0 flex-1 flex-col gap-1">
      <div class="flex items-start justify-between gap-2">
        <NuxtLink :to="`/produk/${item.product_slug}`" class="text-[13px] font-medium leading-[18px] text-text no-underline hover:underline">
          {{ item.name }}
        </NuxtLink>
        <button
          type="button"
          class="-my-2 grid size-11 shrink-0 place-items-center rounded-lg text-muted hover:text-primary"
          :aria-label="`Hapus ${item.name} dari keranjang`"
          @click="emit('remove', item.sku)"
        >
          <UiIcon name="trash" class="size-4" />
        </button>
      </div>
      <p class="text-[12px] leading-4 text-muted">
        <span v-if="item.size">Ukuran {{ item.size }}</span>
        <span v-if="item.size && item.color"> · </span>
        <span v-if="item.color">{{ item.color }}</span>
      </p>
      <div class="mt-auto flex flex-wrap items-center justify-between gap-2">
        <QtyStepper
          :model-value="item.qty"
          @update:model-value="(q) => emit('qty', item.sku, q)"
        />
        <UiPrice :value="item.price * item.qty" size="sm" />
      </div>
    </div>
  </li>
</template>

<script setup lang="ts">
import type { CartItem } from '~/types/api';

const props = defineProps<{ item: CartItem }>();
const emit = defineEmits<{ qty: [sku: string, qty: number]; remove: [sku: string] }>();

const image = computed(() => productImage(props.item.product_slug, props.item.image));
</script>
