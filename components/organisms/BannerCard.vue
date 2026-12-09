<template>
  <!-- §4.3. Satu banner = satu slide. Mesin carousel tidak di sini: BannerSlider
       yang memegang prev/next/dot/swipe (tanpa autoplay), BannerCard hanya
       merender satu kartu. -->
  <section class="relative overflow-hidden rounded-[20px] bg-inverse" :aria-labelledby="id">
    <div class="relative aspect-square md:aspect-[16/9] xl:aspect-[16/5]">
      <img
        v-if="image"
        :src="image"
        alt=""
        aria-hidden="true"
        class="absolute inset-y-0 right-0 h-full w-[62%] object-cover"
        loading="lazy"
        decoding="async"
      />
      <div
        v-if="image"
        class="pointer-events-none absolute inset-y-0 right-0 w-[62%] bg-[linear-gradient(90deg,#000_0%,rgba(0,0,0,0.55)_38%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        class="absolute inset-y-0 left-0 flex flex-col justify-end gap-3 p-5 lg:p-8"
        :class="image ? 'max-w-[58%]' : 'w-full items-center justify-center text-center'"
      >
        <p class="text-[12px] font-semibold uppercase leading-4 tracking-[0.12em] text-inverse-muted">
          {{ eyebrow }}
        </p>
        <h2
          :id="id"
          class="font-display text-[20px] font-extrabold uppercase leading-[1.1] tracking-[-0.02em] text-inverse-text lg:text-[28px] lg:leading-8"
        >{{ headline }}</h2>
        <NuxtLink
          v-if="to"
          :to="to"
          class="inline-flex h-11 w-fit items-center rounded-md bg-white px-5 text-[12px] font-bold uppercase leading-4 tracking-[0.06em] text-[#111111] no-underline transition-colors hover:bg-[#f5f5f5]"
        >{{ cta }}</NuxtLink>
      </div>

      <!-- §5.3: sparkle dekoratif tetap ada bahkan tanpa gambar — satu-satunya
           hal yang bikin kotak hitam tidak terlihat rusak. -->
      <span
        v-for="(s, i) in sparks"
        :key="i"
        class="pointer-events-none absolute size-1.5 rounded-full opacity-90"
        :class="s.cls"
        :style="s.style"
        aria-hidden="true"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    id: string;
    eyebrow: string;
    headline: string;
    cta?: string;
    to?: string;
    image?: string | null;
  }>(),
  { image: null, cta: '', to: '' },
);

// Posisi tetap (bukan acak): acak = hydration mismatch.
const sparks = [
  { cls: 'bg-highlight-500', style: 'top:18%;right:28%' },
  { cls: 'bg-primary-400', style: 'top:34%;right:12%' },
  { cls: 'bg-highlight-500', style: 'top:56%;right:36%' },
  { cls: 'bg-primary-400', style: 'top:72%;right:20%' },
  { cls: 'bg-highlight-500', style: 'top:84%;right:44%' },
];
</script>
