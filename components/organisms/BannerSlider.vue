<template>
  <!-- Slider banner tanpa mesin carousel baru: scroll-snap native yang sudah
       memberi swipe di mobile, plus prev/next + dot. Tanpa autoplay — banner
       yang bergerak sendiri = gangguan. -->
  <section aria-roledescription="carousel" aria-label="Sorotan belanja">
    <div
      ref="track"
      class="flex snap-x snap-mandatory overflow-x-auto motion-reduce:scroll-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      tabindex="0"
      @keydown="onKeydown"
      @scroll.passive="onScroll"
    >
      <div
        v-for="(s, i) in slides"
        :key="s.id"
        class="w-full shrink-0 snap-center"
        role="group"
        aria-roledescription="slide"
        :aria-label="s.headline"
      >
        <BannerCard :id="s.id" :eyebrow="s.eyebrow" :headline="s.headline" :cta="s.cta" :to="s.to" :image="s.image" />
      </div>
    </div>

    <div class="mt-3 flex items-center justify-center gap-1">
      <button
        type="button"
        class="grid size-11 place-items-center rounded-full text-text hover:bg-surface-sunken disabled:opacity-40"
        aria-label="Sebelumnya"
        :disabled="active === 0"
        @click="go(active - 1)"
      >
        <UiIcon name="arrow-left" class="size-5" />
      </button>
      <button
        v-for="(s, i) in slides"
        :key="s.id"
        type="button"
        class="grid size-11 place-items-center rounded-full"
        :aria-label="`Slide ${i + 1} dari ${slides.length}`"
        :aria-current="active === i ? 'true' : undefined"
        @click="go(i)"
      >
        <span class="size-2.5 rounded-full" :class="active === i ? 'bg-highlight' : 'bg-border-input'" />
      </button>
      <button
        type="button"
        class="grid size-11 place-items-center rounded-full text-text hover:bg-surface-sunken disabled:opacity-40"
        aria-label="Berikutnya"
        :disabled="active === slides.length - 1"
        @click="go(active + 1)"
      >
        <UiIcon name="arrow-right" class="size-5" />
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
// Tipe slide lokal: tidak ada konsumen luar yang mengimpor ini, dan `<script setup>`
// tidak boleh punya export ES module.
interface BannerSlide {
  id: string;
  eyebrow: string;
  headline: string;
  cta?: string;
  to?: string;
  image?: string | null;
}

const props = defineProps<{ slides: BannerSlide[] }>();

const track = ref<HTMLElement | null>(null);
const active = ref(0);
// Tujuan scroll programatik. Selama animasi `smooth` berjalan, `onScroll` akan
// membaca posisi antara (mis. 0.4 lebar) dan membulatkannya ke slide yang salah —
// dot sempat balik ke slide lama dan, kalau animasi ter-throttle, berhenti di situ.
// Jadi `onScroll` diabaikan sampai posisi benar-benar sampai di tujuan.
let pending: number | null = null;

function go(i: number) {
  const el = track.value;
  if (!el) return;
  const next = Math.max(0, Math.min(props.slides.length - 1, i));
  pending = next;
  active.value = next;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollTo({ left: next * el.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
}

// Satu slide = satu lebar viewport track, jadi posisi aktif = scrollLeft/lebar.
function onScroll() {
  const el = track.value;
  if (!el || !el.clientWidth) return;
  if (pending !== null) {
    if (Math.abs(el.scrollLeft - pending * el.clientWidth) > 2) return;
    pending = null;
  }
  active.value = Math.round(el.scrollLeft / el.clientWidth);
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'ArrowLeft') {
    e.preventDefault();
    go(active.value - 1);
  } else if (e.key === 'ArrowRight') {
    e.preventDefault();
    go(active.value + 1);
  }
}
</script>
