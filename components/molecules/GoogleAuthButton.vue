<template>
  <!-- Navigasi penuh (bukan NuxtLink/$fetch): endpoint ini membalas 302 ke
       consent screen Google, dan fetch di SPA tidak bisa memindahkan dokumen
       ke domain lain. <a> = satu-satunya cara yang benar. -->
  <a
    href="/api/auth/google/start"
    class="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md border border-border-input bg-surface px-4 text-[14px] font-semibold text-text no-underline transition-colors hover:bg-surface-sunken focus-visible:outline-2 focus-visible:outline-offset-2"
  >
    <svg class="size-4" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="#4285F4" d="M23 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.2a5.3 5.3 0 0 1-2.3 3.5v2.9h3.7c2.1-2 3.4-4.9 3.4-8.6z" />
      <path fill="#34A853" d="M12 24c3.1 0 5.7-1 7.6-2.8l-3.7-2.9c-1 .7-2.3 1.1-3.9 1.1-3 0-5.5-2-6.4-4.7H1.8v3A12 12 0 0 0 12 24z" />
      <path fill="#FBBC05" d="M5.6 14.7a7.2 7.2 0 0 1 0-4.6v-3H1.8a12 12 0 0 0 0 10.6l3.8-3z" />
      <path fill="#EA4335" d="M12 4.8c1.7 0 3.2.6 4.4 1.7l3.3-3.3A12 12 0 0 0 1.8 7.1l3.8 3c.9-2.7 3.4-5.3 6.4-5.3z" />
    </svg>
    Lanjutkan dengan Google
  </a>
</template>
