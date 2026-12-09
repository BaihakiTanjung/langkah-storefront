<template>
  <!-- §6 /produk/[slug]: media 1:1 putih, thumbnail 64×64 di atas #f5f5f5. -->
  <div class="flex flex-col gap-3">
    <div class="overflow-hidden rounded-xl bg-surface">
      <img
        :src="active"
        :alt="`Foto produk ${alt}`"
        width="800"
        height="800"
        loading="eager"
        decoding="async"
        class="aspect-square w-full object-contain"
      />
    </div>
    <div v-if="images.length > 1" class="flex gap-2 overflow-x-auto" role="group" aria-label="Galeri produk">
      <button
        v-for="(img, i) in images"
        :key="img"
        type="button"
        class="size-16 shrink-0 overflow-hidden rounded-lg border-2 bg-surface-sunken"
        :class="img === active ? 'border-text' : 'border-transparent'"
        :aria-label="`Lihat gambar ${i + 1}`"
        :aria-pressed="img === active"
        @click="active = img"
      >
        <img :src="img" alt="" width="128" height="128" loading="lazy" decoding="async" class="size-full object-contain" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ images: string[]; alt: string }>();
const active = ref(props.images[0] ?? '/placeholder.svg');
</script>
