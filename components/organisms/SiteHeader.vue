<template>
  <!-- .site-header tetap @utility di main.css: lightningcss menggabungkan
       backdrop-filter/-webkit-backdrop-filter jadi satu properti, dan urutan
       prefiks→standar harus dijaga (regresi f1b1b29c). -->
  <header class="site-header">
    <div class="container-langkah flex h-14 items-center gap-4 lg:h-16">
      <NuxtLink to="/" aria-label="Langkah — beranda" class="shrink-0 text-text no-underline">
        <BrandLogo />
      </NuxtLink>

      <div class="mx-auto hidden w-full max-w-[560px] flex-1 lg:block">
        <SearchBar />
      </div>

      <div class="ms-auto flex items-center gap-1 lg:ms-0">
        <!-- Akun: satu-satunya tempat state login terlihat. Belum masuk = tombol
             "Login" (teks selalu tampil, tanpa ikon); sudah masuk = menu dengan
             nama user, "Pesanan", "Keluar". -->
        <UiButton
          v-if="!user"
          to="/masuk"
          aria-label="Login ke akun"
          class="px-3 text-[13px] font-medium"
        >Login</UiButton>

        <UDropdownMenu v-else :items="accountItems" :content="{ align: 'end' }">
          <button
            type="button"
            class="flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-lg px-2 text-text hover:bg-surface-sunken xl:justify-start"
            :aria-label="`Akun ${user.display_name || user.email}`"
          >
            <UiIcon name="user" class="size-5" />
            <span class="hidden max-w-[120px] truncate text-[13px] font-medium xl:inline">
              {{ user.display_name || user.email }}
            </span>
            <UiIcon name="chevron-down" class="hidden size-4 xl:block" />
          </button>
        </UDropdownMenu>

        <!-- Keranjang hanya untuk user login: tamu cukup melihat tombol "Login".
             Tinggi header tidak berubah karena slot ini tetap satu baris h-14/
             lg:h-16 dan tidak ada tombol kosong pengganti. -->
        <NuxtLink
          v-if="user"
          to="/keranjang"
          class="relative flex h-11 min-w-11 flex-col items-center justify-center gap-0.5 rounded-lg px-1 text-text no-underline hover:bg-surface-sunken"
          :aria-label="`Keranjang belanja, ${count} item`"
        >
          <UiIcon name="cart" class="size-5" />
          <span class="hidden text-[10px] font-medium leading-[12px] xl:block">Keranjang</span>
          <span
            v-if="count > 0"
            class="absolute right-0.5 top-0.5 grid min-w-4 place-items-center rounded-full bg-primary px-1 text-[10px] font-semibold tabular-nums text-primary-contrast"
            aria-hidden="true"
          >{{ count }}</span>
        </NuxtLink>
      </div>
    </div>

    <!-- <1024: pencarian di baris sendiri (56px + 52px). -->
    <div class="container-langkah pb-3 lg:hidden">
      <SearchBar />
    </div>

    <!-- §3.3 nav sekunder. SALE selalu ada meski tak ada data diskon: ia tautan
         kategori statis `/produk?sort=discount` (200 + EmptyState), bukan shelf
         yang butuh sort=discount di API katalog (itu masih 422). -->
    <nav aria-label="Navigasi utama" class="border-b border-border">
      <ul
        class="container-langkah m-0 flex list-none items-center gap-6 overflow-x-auto p-0 [scrollbar-width:none] md:justify-center [&::-webkit-scrollbar]:hidden"
      >
        <li class="flex-none">
          <NuxtLink :to="'/produk'" :class="nav('')">Semua Produk</NuxtLink>
        </li>
        <li v-for="c in categories" :key="c.slug" class="flex-none">
          <NuxtLink :to="`/kategori/${c.slug}`" :class="nav(`/kategori/${c.slug}`)">{{ c.name }}</NuxtLink>
        </li>
        <li class="flex-none">
          <NuxtLink to="/produk?sort=discount" :class="navSale">Sale</NuxtLink>
        </li>
      </ul>
    </nav>
  </header>
</template>

<script setup lang="ts">
import type { Category } from '~/types/api';

// Header memakai cart yang sama dengan halaman keranjang (satu useAsyncData,
// key 'cart'), jadi badge tidak pernah beda dengan isi halaman. Composable ini
// tetap dipanggil tanpa guard: setelah login (tanpa reload) badge harus langsung
// ada, dan instance-nya tidak bisa dibuat belakangan dari dalam watch. Badge-nya
// sendiri hanya dirender saat `user` — tamu tidak pernah melihat angkanya.
const { count } = useCart();
const { user, logout } = useAuth();
const route = useRoute();

// Menu akun. "Pesanan" mengarah ke /lacak — satu-satunya halaman pesanan yang
// ada (tidak ada daftar pesanan per user; order service belum punya endpoint
// itu). Menu yang menuju 404 lebih buruk daripada menu yang jujur.
const accountItems = computed(() => [
  [
    { label: user.value?.display_name || user.value?.email || '', type: 'label' as const },
  ],
  [
    { label: 'Pesanan', to: '/lacak' },
    { label: 'Keluar', onSelect: () => onLogout() },
  ],
]);

async function onLogout() {
  await logout();
  await navigateTo('/');
}

const { data: catEnv } = await useFetch<{ data: Category[] }>('/api/categories', {
  key: 'categories',
});
const categories = computed(() => catEnv.value?.data ?? []);

// §4.5: h-11 = tap target 44px; slot aktif = underline 2px lewat ::after.
function nav(href: string) {
  const active = href ? route.path === href : route.path === '/produk';
  return [
    'relative flex h-11 items-center whitespace-nowrap px-0.5 text-[13px] leading-[18px] no-underline transition-colors',
    active
      ? "font-semibold text-text after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-text after:content-['']"
      : 'font-medium text-muted hover:text-text',
  ];
}

// §4.5 SALE variant: merah + uppercase + bold (3 kanal, §7.4). Warna merah
// bukan pembeda tunggal, jadi buta warna merah-hijau tetap melihatnya.
const navSale = [
  'relative flex h-11 items-center whitespace-nowrap px-0.5 text-[13px] font-bold uppercase leading-[18px] tracking-[0.06em] text-primary no-underline transition-colors hover:text-primary-hover',
];
</script>
