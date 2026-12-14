<template>
  <!-- §3.2. Magnifier = tombol 44px di dalam field, setelah input di DOM supaya
       Tab berhenti di input dulu. Tidak ada dropdown kategori: katalog tidak
       punya endpoint kategori-dalam-search dan menunya akan jadi tombol mati. -->
  <form role="search" class="relative w-full" @submit.prevent="submit">
    <label for="cari" class="sr-only">Cari produk</label>
    <input
      id="cari"
      v-model="q"
      name="q"
      type="search"
      autocomplete="off"
      placeholder="Cari sepatu, sandal…"
      class="h-10 w-full rounded-full border border-transparent bg-surface-sunken ps-10 pe-4 text-[13px] leading-[18px] text-text placeholder:text-muted focus:border-border-input focus-visible:outline-none"
    />
    <button
      type="submit"
      class="absolute left-0 top-0 grid size-11 place-items-center rounded-full text-muted hover:text-text"
      aria-label="Cari"
    >
      <UiIcon name="search" class="size-4" />
    </button>
  </form>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{ initial?: string }>(), { initial: '' });
const router = useRouter();
const route = useRoute();
const q = ref(props.initial || (route.query.q as string) || '');

function submit() {
  // Kosong = parameter dihapus, bukan `?q=` — URL bersih = canonical bersih.
  const query = { ...route.query };
  if (q.value.trim()) query.q = q.value.trim();
  else delete query.q;
  delete query.page;
  // Home tidak punya listing: `/?q=x` cuma memuat ulang beranda. Pencarian
  // dikirim ke /produk, satu-satunya halaman yang membaca `q`.
  const path = route.path === '/' ? '/produk' : route.path;
  router.push({ path, query });
}
</script>
