<template>
  <div class="flex flex-wrap gap-2" role="group" :aria-label="label">
    <UButton
      v-for="s in sizes"
      :key="s"
      :aria-pressed="modelValue === s"
      :variant="modelValue === s ? 'solid' : 'outline'"
      :color="modelValue === s ? 'primary' : 'neutral'"
      :disabled="disabled.includes(s)"
      :title="disabled.includes(s) ? 'Kombinasi warna ini tidak tersedia' : undefined"
      size="sm"
      class="min-w-11 justify-center rounded-full tabular-nums"
      @click="emit('update:modelValue', s)"
    >
      {{ s }}
    </UButton>
  </div>
</template>

<script setup lang="ts">
// Ukuran = teks, bukan swatch warna: angka 39 tidak bisa ditampilkan sebagai
// warna, dan pembeli pria/wanita membaca angka.
withDefaults(
  defineProps<{
    sizes: string[];
    modelValue: string | null;
    disabled?: string[];
    label?: string;
  }>(),
  { disabled: () => [], label: 'Pilih ukuran' },
);
const emit = defineEmits<{ 'update:modelValue': [string] }>();
</script>
