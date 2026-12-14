<template>
  <!-- §6 /produk/[slug]: media 1:1 putih, slider + panah + thumbnail 64×64. -->
  <div
    class="flex flex-col gap-3"
    tabindex="0"
    role="group"
    aria-label="Galeri produk"
    @keydown.left.prevent="go(-1)"
    @keydown.right.prevent="go(1)"
  >
    <div class="relative overflow-hidden rounded-xl bg-surface">
      <img
        :src="current"
        :alt="`Foto produk ${alt} — ${labels[idx] ?? ''}`"
        width="800"
        height="800"
        class="aspect-square w-full touch-pan-y object-contain"
        :loading="idx === 0 ? 'eager' : 'lazy'"
        :fetchpriority="idx === 0 ? 'high' : 'auto'"
        decoding="async"
        draggable="false"
        @pointerdown="start"
        @pointerup="end"
        @pointercancel="cancel"
      />

      <template v-if="list.length > 1">
        <button
          type="button"
          class="absolute left-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-xl text-text shadow-sm backdrop-blur hover:bg-white"
          aria-label="Gambar sebelumnya"
          @click="go(-1)"
        >‹</button>
        <button
          type="button"
          class="absolute right-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-xl text-text shadow-sm backdrop-blur hover:bg-white"
          aria-label="Gambar berikutnya"
          @click="go(1)"
        >›</button>
      </template>
    </div>

    <div v-if="list.length > 1" class="flex items-center gap-2 overflow-x-auto">
      <button
        v-for="(img, i) in list"
        :key="img"
        type="button"
        class="size-16 shrink-0 overflow-hidden rounded-lg border-2 bg-surface-sunken"
        :class="i === idx ? 'border-text' : 'border-transparent'"
        :aria-label="`Lihat gambar ${i + 1}`"
        :aria-pressed="i === idx"
        @click="idx = i"
      >
        <img :src="img" alt="" width="128" height="128" loading="lazy" decoding="async" class="size-full object-contain" />
      </button>
    </div>

    <p v-if="list.length > 1" class="text-xs text-muted" aria-live="polite">
      {{ idx + 1 }} / {{ list.length }}
    </p>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ images: string[]; alt: string }>();

const labels = ['tampak samping', 'tampak 3/4', 'tampak atas', 'sol', 'detail material'];
const idx = ref(0);
const list = computed(() => (props.images.length ? props.images : ['/placeholder.svg']));
const current = computed(() => list.value[idx.value] ?? list.value[0]!);
// Gambar berganti (produk lain) -> jangan mulai dari indeks produk sebelumnya.
watch(() => props.images, () => { idx.value = 0; });

// Wrap: panah di ujung kanan kembali ke gambar pertama, bukan disabled.
function go(step: number) {
  const n = list.value.length;
  if (n < 2) return;
  idx.value = (idx.value + step + n) % n;
}

// Swipe tanpa library: simpan X awal, bandingkan saat pointerup.
let startX: number | null = null;
function start(e: PointerEvent) {
  startX = e.clientX;
}
function end(e: PointerEvent) {
  if (startX === null) return;
  const dx = e.clientX - startX;
  startX = null;
  if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
}
function cancel() {
  startX = null;
}
</script>
