<template>
  <!-- Geometri identik kartu v2: media 1:1 + 2 baris nama + harga, tanpa bg kartu. -->
  <div aria-hidden="true" class="flex h-full flex-col">
    <div class="shimmer aspect-square rounded-xl" />
    <div class="flex flex-1 flex-col gap-1 pt-3">
      <div class="min-h-[36px]">
        <div class="shimmer h-[18px] w-3/4 rounded-sm" />
        <div class="shimmer mt-1 h-[18px] w-1/2 rounded-sm" />
      </div>
      <div class="mt-auto flex items-baseline gap-2">
        <div class="shimmer h-5 w-24 rounded-sm" />
      </div>
    </div>
  </div>
</template>
