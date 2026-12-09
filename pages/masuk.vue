<template>
  <!-- Layout default (header + footer) tetap dipakai: nav dan tautan "Masuk"
       harus konsisten dengan halaman lain. Yang tidak ada di sini hanya banner
       dan shelf — form-nya satu kolom terpusat. -->
  <div class="container-langkah max-w-[420px] py-10">
    <h1 class="text-[22px] font-bold leading-7 tracking-[-0.02em] text-text">Masuk</h1>
    <p class="mt-1 text-[13px] leading-[18px] text-muted">
      Masuk untuk melanjutkan ke keranjang dan pesananmu.
    </p>

    <form class="mt-6 flex flex-col gap-4" novalidate @submit.prevent="submit">
      <div class="flex flex-col gap-2">
        <UiLabel for="email">Email</UiLabel>
        <UiInput
          id="email"
          v-model="email"
          type="email"
          name="email"
          inputmode="email"
          autocomplete="email"
          required
          :invalid="!!error"
        />
      </div>

      <div class="flex flex-col gap-2">
        <UiLabel for="password">Password</UiLabel>
        <UiInput
          id="password"
          v-model="password"
          type="password"
          name="password"
          autocomplete="current-password"
          required
          :invalid="!!error"
        />
      </div>

      <p v-if="error" class="rounded-lg bg-error-soft px-3 py-2 text-[13px] leading-[18px] text-error" role="alert">
        {{ error }}
      </p>

      <UiButton type="submit" size="lg" block :loading="pending">Masuk</UiButton>
    </form>

    <template v-if="google">
      <UiDivider label="atau" />
      <GoogleAuthButton />
    </template>
    <p v-else class="mt-4 text-[12px] leading-4 text-muted">
      Login Google belum tersedia. Pakai email dan password dulu.
    </p>

    <p class="mt-6 text-[13px] leading-[18px] text-muted">
      Belum punya akun?
      <NuxtLink to="/daftar" class="font-semibold text-primary">Daftar</NuxtLink>
    </p>
  </div>
</template>

<script setup lang="ts">
const auth = useAuth();
const { pending } = auth;

const email = ref('');
const password = ref('');
const error = ref('');

// Status Google diputuskan saat SSR: tombol yang tidak mungkin berhasil tidak
// boleh dirender sama sekali (503 google_not_configured = kredensial belum ada).
const { data: googleStatus } = await useFetch<{ available: boolean }>('/api/auth/google-status', {
  key: 'google-status',
});
const google = computed(() => googleStatus.value?.available ?? false);

async function submit() {
  error.value = '';
  try {
    await auth.login(email.value.trim(), password.value);
    await navigateTo('/');
  } catch (e) {
    error.value = authErrorMessage(e);
  }
}

useSeoMeta({ title: 'Masuk — Langkah', robots: 'noindex, nofollow' });
</script>
