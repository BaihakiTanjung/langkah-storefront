<template>
  <div class="container-langkah max-w-[420px] py-10">
    <h1 class="text-[22px] font-bold leading-7 tracking-[-0.02em] text-text">Daftar</h1>
    <p class="mt-1 text-[13px] leading-[18px] text-muted">
      Buat akun agar keranjang dan pesananmu tersimpan.
    </p>

    <form class="mt-6 flex flex-col gap-4" novalidate @submit.prevent="submit">
      <div class="flex flex-col gap-2">
        <UiLabel for="nama">Nama (opsional)</UiLabel>
        <UiInput id="nama" v-model="name" name="name" autocomplete="name" />
      </div>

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
          autocomplete="new-password"
          required
          :invalid="!!error"
        />
        <p class="text-[12px] leading-4 text-muted">Minimal 8 karakter.</p>
      </div>

      <p v-if="error" class="rounded-lg bg-error-soft px-3 py-2 text-[13px] leading-[18px] text-error" role="alert">
        {{ error }}
      </p>

      <UiButton type="submit" size="lg" block :loading="pending">Daftar</UiButton>
    </form>

    <template v-if="google">
      <UiDivider label="atau" />
      <GoogleAuthButton />
    </template>

    <p class="mt-6 text-[13px] leading-[18px] text-muted">
      Sudah punya akun?
      <NuxtLink to="/masuk" class="font-semibold text-primary">Masuk</NuxtLink>
    </p>
  </div>
</template>

<script setup lang="ts">
const auth = useAuth();
const { pending } = auth;

const name = ref('');
const email = ref('');
const password = ref('');
const error = ref('');

const { data: googleStatus } = await useFetch<{ available: boolean }>('/api/auth/google-status', {
  key: 'google-status',
});
const google = computed(() => googleStatus.value?.available ?? false);

async function submit() {
  error.value = '';
  try {
    await auth.register(email.value.trim(), password.value, name.value.trim());
    await navigateTo('/');
  } catch (e) {
    error.value = authErrorMessage(e);
  }
}

useSeoMeta({ title: 'Daftar — Langkah', robots: 'noindex, nofollow' });
</script>
