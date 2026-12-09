<template>
  <!-- Logo Langkah: tangga naik = "langkah". Sengaja bukan jejak kaki —
       owner minta tidak ada unsur kaki di seluruh brand. Inline SVG (bukan <img>)
       supaya wordmark memakai font-display dari dokumen, bukan fallback sistem. -->
  <svg
    viewBox="0 0 132 32"
    role="img"
    aria-label="Langkah"
    fill="none"
    class="block h-8 w-auto"
  >
    <rect width="32" height="32" rx="8" fill="#111111" />
    <path d="M7 25V19h6v-6h6V7h6v18H7Z" fill="#ffffff" />
    <rect x="19" y="7" width="6" height="6" fill="#d32f2f" />
    <text
      x="41"
      y="23.5"
      font-family="Plus Jakarta Sans, Inter, ui-sans-serif, system-ui, sans-serif"
      font-size="21"
      font-weight="800"
      letter-spacing="-0.6"
      fill="currentColor"
    >Langkah</text>
  </svg>
</template>
