<template>
  <nav aria-label="Breadcrumb">
    <ol class="m-0 flex list-none flex-wrap items-center gap-1 p-0 text-[12px] leading-4 text-muted">
      <li v-for="(c, i) in crumbs" :key="c.to" class="flex items-center gap-1">
        <NuxtLink v-if="i < crumbs.length - 1" :to="c.to" class="inline-flex min-h-11 items-center text-muted no-underline hover:text-text">{{ c.label }}</NuxtLink>
        <span v-else class="font-medium text-text" aria-current="page">{{ c.label }}</span>
        <span v-if="i < crumbs.length - 1" aria-hidden="true">/</span>
      </li>
    </ol>
  </nav>
</template>

<script setup lang="ts">
defineProps<{ crumbs: { label: string; to: string }[] }>();
</script>
