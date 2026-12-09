<template>
  <UAccordion :items="groups" type="multiple" :default-value="groups.map((g) => g.value)">
    <template #body="{ item }">
      <div class="flex flex-wrap gap-2 pt-1">
        <button
          v-for="opt in options(item.value)"
          :key="opt.value"
          type="button"
          :aria-pressed="isActive(item.value, opt.value)"
          class="inline-flex h-11 items-center rounded-full border px-3 text-[12px] leading-4 transition-colors"
          :class="isActive(item.value, opt.value)
            ? 'border-text bg-text text-bg'
            : 'border-border bg-surface text-muted hover:border-text hover:text-text'"
          @click="toggle(item.value, opt.value)"
        >
          {{ opt.label }}
        </button>
      </div>
    </template>
  </UAccordion>
</template>

<script setup lang="ts">
// Properti filter = query URL. Setiap klik menghasilkan navigasi, jadi hasil
// bisa di-bookmark/dibagikan dan tidak ada state tersembunyi.
export interface FilterOption {
  value: string;
  label: string;
}

const props = defineProps<{
  groups: { label: string; value: string; options: FilterOption[] }[];
  active: Record<string, string | null>;
}>();

const emit = defineEmits<{ change: [key: string, value: string | null] }>();

function options(key: string) {
  return props.groups.find((g) => g.value === key)?.options ?? [];
}
function isActive(key: string, value: string) {
  return props.active[key] === value;
}
function toggle(key: string, value: string) {
  emit('change', key, isActive(key, value) ? null : value);
}
</script>
