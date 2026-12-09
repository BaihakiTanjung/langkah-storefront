<template>
  <span class="flex flex-wrap items-baseline gap-x-2 gap-y-1 tabular-nums">
    <span :class="size === 'sm' ? smClass : mdClass">{{ formatRupiah(value) }}</span>
    <span
      v-if="compareAt && compareAt > value"
      class="whitespace-nowrap text-[12px] font-normal leading-4 text-subtle line-through"
    >
      {{ formatRupiah(compareAt) }}
    </span>
  </span>
</template>

<script setup lang="ts">
// Intl hanya untuk pemisah ribuan; rupiah tidak punya sen jadi tidak ada desimal.
withDefaults(defineProps<{ value: number; compareAt?: number | null; size?: 'sm' | 'md' }>(), {
  size: 'md',
});

// "Rp 349.000" tidak boleh pecah dua baris.
const mdClass = 'whitespace-nowrap font-display text-2xl leading-[32px] font-bold text-text';
// Harga kartu: 14px/20px, sebaris dengan nama (mata jatuh ke foto, bukan angka).
const smClass = 'whitespace-nowrap text-[14px] leading-5 font-bold text-text';
</script>
