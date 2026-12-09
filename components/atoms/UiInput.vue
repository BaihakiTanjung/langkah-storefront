<template>
  <!-- §6 /checkout: input 44px, border input 4.54:1, teks 14px (di bawah ini iOS
       auto-zoom saat fokus). -->
  <UInput
    :id="id"
    :model-value="modelValue"
    :type="type"
    :name="name"
    :placeholder="placeholder"
    :autocomplete="autocomplete"
    :inputmode="inputmode"
    :required="required"
    :disabled="disabled"
    :invalid="invalid"
    size="md"
    class="w-full"
    :ui="{ base: 'h-11 rounded-lg border border-border-input bg-surface text-[14px]' }"
    @update:model-value="(v) => emit('update:modelValue', String(v ?? ''))"
  />
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    id?: string;
    name?: string;
    modelValue?: string;
    type?: string;
    placeholder?: string;
    autocomplete?: string;
    inputmode?: 'text' | 'numeric' | 'tel' | 'email';
    required?: boolean;
    disabled?: boolean;
    invalid?: boolean;
  }>(),
  { modelValue: '', type: 'text' },
);
const emit = defineEmits<{ 'update:modelValue': [string] }>();
</script>
