<template>
  <USkeleton class="rounded-md" :class="class" />
</template>

<script setup lang="ts">
// Skeleton, bukan spinner penuh halaman: layout sudah punya bentuk sebelum data.
defineProps<{ class?: string }>();
</script>
