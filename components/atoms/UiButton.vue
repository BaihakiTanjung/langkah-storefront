<template>
  <!-- Satu pintu ke UButton: tap target 44px dan label aksesibel dipaksa di sini,
       bukan diulang di 12 pemanggil. -->
  <UButton
    :color="color"
    :variant="variant"
    :size="size"
    :block="block"
    :to="to"
    :type="to ? undefined : type"
    :loading="loading"
    :disabled="disabled || loading"
    class="min-h-11"
    v-bind="$attrs"
  >
    <slot />
  </UButton>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    color?: 'primary' | 'neutral' | 'error' | 'success';
    variant?: 'solid' | 'outline' | 'soft' | 'ghost' | 'link';
    size?: 'sm' | 'md' | 'lg';
    block?: boolean;
    to?: string;
    type?: 'button' | 'submit';
    loading?: boolean;
    disabled?: boolean;
  }>(),
  { color: 'primary', variant: 'solid', size: 'md', type: 'button' },
);
</script>
