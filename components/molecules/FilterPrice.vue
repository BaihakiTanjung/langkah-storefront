<template>
  <form class="flex flex-col gap-3" @submit.prevent="apply">
    <div class="flex items-center gap-2">
      <UiInput
        id="harga-min"
        v-model="min"
        inputmode="numeric"
        placeholder="Min"
        :aria-label="`Harga minimum, sekitar ${formatRupiah(bounds.min)}`"
      />
      <span class="text-muted">–</span>
      <UiInput
        id="harga-max"
        v-model="max"
        inputmode="numeric"
        placeholder="Maks"
        :aria-label="`Harga maksimum, sekitar ${formatRupiah(bounds.max)}`"
      />
    </div>
    <!-- NuxtUI `soft` = tint primary/10 alpha: #d32f2f di atasnya cuma 4.28:1.
         Plate jadi token `soft` (#fef2f2 terang / #2b1212 gelap) dan label pakai
         `text-primary`, yang ikut dark mode (#ef6e6e): 4.55:1 terang, 5.95:1
         gelap. `text-primary-700` salah — hex statis, 2.93:1 di dark. Lihat §1.3. -->
    <UiButton type="submit" variant="soft" size="sm" class="bg-primary-soft text-primary">Terapkan</UiButton>
  </form>
</template>

<script setup lang="ts">
const props = defineProps<{ bounds: { min: number; max: number }; min?: number; max?: number }>();
const emit = defineEmits<{ change: [min: number | null, max: number | null] }>();

const min = ref(props.min ? String(props.min) : '');
const max = ref(props.max ? String(props.max) : '');

function apply() {
  // Angka kosong / bukan angka = filter dilepas, bukan 0 (0 akan menyaring semua).
  const lo = Number(min.value.replace(/\D/g, '')) || null;
  const hi = Number(max.value.replace(/\D/g, '')) || null;
  emit('change', lo, hi);
}
</script>
