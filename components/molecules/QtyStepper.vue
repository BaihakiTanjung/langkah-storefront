<template>
  <!-- §6: stepper berbatas border-input (4.54:1 — 1.4.11 lulus), 44px per tombol. -->
  <div class="inline-flex items-center overflow-hidden rounded-lg border border-border-input bg-surface">
    <button
      type="button"
      class="grid size-11 cursor-pointer place-items-center border-0 bg-transparent text-text hover:bg-surface-sunken disabled:cursor-not-allowed disabled:text-subtle"
      aria-label="Kurangi jumlah"
      :disabled="modelValue <= min"
      @click="emit('update:modelValue', Math.max(min, modelValue - 1))"
    >
      <UiIcon name="minus" class="size-4" />
    </button>
    <span class="min-w-11 text-center text-[13px] font-semibold tabular-nums text-text" aria-live="polite">{{ modelValue }}</span>
    <button
      type="button"
      class="grid size-11 cursor-pointer place-items-center border-0 bg-transparent text-text hover:bg-surface-sunken disabled:cursor-not-allowed disabled:text-subtle"
      aria-label="Tambah jumlah"
      :disabled="modelValue >= max"
      @click="emit('update:modelValue', Math.min(max, modelValue + 1))"
    >
      <UiIcon name="plus" class="size-4" />
    </button>
  </div>
</template>

<script setup lang="ts">
// 1..10 = batas yang sama dengan CHECK di cart service; tidak ada gunanya
// mengizinkan 12 di UI lalu ditolak server.
withDefaults(defineProps<{ modelValue: number; min?: number; max?: number }>(), { min: 1, max: 10 });
const emit = defineEmits<{ 'update:modelValue': [number] }>();
</script>
