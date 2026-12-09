<template>
  <form class="flex flex-col gap-4" novalidate @submit.prevent="submit">
    <fieldset class="grid gap-4 border-0 p-0 sm:grid-cols-2">
      <legend class="mb-2 text-[13px] font-bold leading-[18px] text-text">Data penerima</legend>

      <div class="flex flex-col gap-2">
        <UiLabel for="nama">Nama lengkap</UiLabel>
        <UiInput id="nama" v-model="form.customer_name" autocomplete="name" required :invalid="!!errors.customer_name" />
        <p v-if="errors.customer_name" class="text-[12px] leading-4 text-error">{{ errors.customer_name }}</p>
      </div>

      <div class="flex flex-col gap-2">
        <UiLabel for="telepon">Nomor HP / WhatsApp</UiLabel>
        <UiInput
          id="telepon"
          v-model="form.customer_phone"
          inputmode="tel"
          autocomplete="tel"
          placeholder="08xxxxxxxxxx"
          required
          :invalid="!!errors.customer_phone"
        />
        <p v-if="errors.customer_phone" class="text-[12px] leading-4 text-error">{{ errors.customer_phone }}</p>
      </div>

      <div class="flex flex-col gap-2 sm:col-span-2">
        <UiLabel for="email">Email (opsional)</UiLabel>
        <UiInput id="email" v-model="form.customer_email" type="email" autocomplete="email" />
      </div>

      <div class="flex flex-col gap-2 sm:col-span-2">
        <UiLabel for="alamat">Alamat lengkap</UiLabel>
        <UTextarea
          id="alamat"
          v-model="form.ship_address"
          :rows="3"
          autocomplete="street-address"
          placeholder="Jalan, nomor rumah, RT/RW, kecamatan"
          class="w-full"
        />
        <p v-if="errors.ship_address" class="text-[12px] leading-4 text-error">{{ errors.ship_address }}</p>
      </div>

      <div class="flex flex-col gap-2">
        <UiLabel for="kota">Kota / Kabupaten</UiLabel>
        <UiInput id="kota" v-model="form.ship_city" autocomplete="address-level2" required :invalid="!!errors.ship_city" />
        <p v-if="errors.ship_city" class="text-[12px] leading-4 text-error">{{ errors.ship_city }}</p>
      </div>

      <div class="flex flex-col gap-2">
        <UiLabel for="kodepos">Kode pos</UiLabel>
        <UiInput
          id="kodepos"
          v-model="form.ship_postal"
          inputmode="numeric"
          autocomplete="postal-code"
          required
          :invalid="!!errors.ship_postal"
        />
        <p v-if="errors.ship_postal" class="text-[12px] leading-4 text-error">{{ errors.ship_postal }}</p>
      </div>

      <div class="flex flex-col gap-2 sm:col-span-2">
        <UiLabel for="catatan" hint>Catatan untuk kurir (opsional)</UiLabel>
        <UiInput id="catatan" v-model="form.note" placeholder="Patokan alamat, jam kirim, dll." />
      </div>
    </fieldset>

    <fieldset class="border-0 p-0">
      <legend class="mb-2 text-[13px] font-bold leading-[18px] text-text">Metode pengiriman</legend>
      <URadioGroup v-model="shipping" :items="shippingOptions" orientation="vertical" />
    </fieldset>

    <p v-if="error" class="rounded-lg bg-error-soft px-3 py-2 text-[13px] text-error" role="alert">
      {{ error }}
    </p>

    <UiButton type="submit" size="lg" block :loading="busy">
      Buat pesanan — {{ formatRupiah(total) }}
    </UiButton>
    <p class="text-[12px] leading-4 text-muted">
      Dengan membuat pesanan, kamu setuju pada syarat retur 30 hari kami. Pembayaran dilakukan
      setelah pesanan dibuat.
    </p>
  </form>
</template>

<script setup lang="ts">
import type { CartItem, CheckoutResult } from '~/types/api';

const props = defineProps<{ items: CartItem[]; subtotal: number }>();
const emit = defineEmits<{ done: [result: CheckoutResult] }>();

const router = useRouter();
const cart = useCart();
const busy = ref(false);
const error = ref('');

const form = reactive({
  customer_name: '',
  customer_phone: '',
  customer_email: '',
  ship_address: '',
  ship_city: '',
  ship_postal: '',
  note: '',
});

// Gratis ongkir di atas Rp 200.000 — angka yang sama dengan TrustBadges, supaya
// janji di halaman produk dan tagihan tidak pernah berbeda.
const shippingOptions = [
  { label: 'Reguler — gratis di atas Rp 200.000', value: 'reguler' },
  { label: 'Kargo (3–5 hari)', value: 'kargo' },
];
const shipping = ref('reguler');
const shippingCost = computed(() => (shipping.value === 'kargo' ? 20000 : 0));
const total = computed(() => props.subtotal + shippingCost.value);

// Satu UUID per pembukaan halaman checkout, bukan per klik: retry (jaringan
// putus, tombol dobel) mengirim key yang sama dan order service menjawab order
// yang sama, bukan order kedua.
const idempotencyKey = useState('checkout-idem', () => crypto.randomUUID());

const errors = reactive<Record<string, string>>({});

function validate() {
  for (const k of Object.keys(errors)) delete errors[k];
  if (form.customer_name.trim().length < 3) errors.customer_name = 'Nama minimal 3 karakter.';
  // Nomor HP Indonesia: 08xx / +62 8xx, 9–15 digit setelah normalisasi.
  if (!/^(\+?62|0)8\d{7,12}$/.test(form.customer_phone.replace(/[\s-]/g, '')))
    errors.customer_phone = 'Nomor HP tidak valid (contoh 08123456789).';
  if (form.ship_address.trim().length < 10) errors.ship_address = 'Alamat terlalu pendek.';
  if (!form.ship_city.trim()) errors.ship_city = 'Kota wajib diisi.';
  if (!/^\d{5}$/.test(form.ship_postal.trim())) errors.ship_postal = 'Kode pos 5 digit.';
  return Object.keys(errors).length === 0;
}

async function submit() {
  error.value = '';
  if (!validate()) return;
  busy.value = true;
  try {
    const res = await $fetch<{ data: CheckoutResult }>('/api/orders', {
      method: 'POST',
      headers: { 'Idempotency-Key': idempotencyKey.value },
      body: {
        customer_name: form.customer_name.trim(),
        customer_phone: form.customer_phone.trim(),
        customer_email: form.customer_email.trim() || null,
        ship_address: form.ship_address.trim(),
        ship_city: form.ship_city.trim(),
        ship_postal: form.ship_postal.trim(),
        note: form.note.trim() || null,
        shipping_cost: shippingCost.value,
        items: props.items.map((i) => ({ sku: i.sku, product_slug: i.product_slug, qty: i.qty })),
      },
    });
    // Keranjang sudah jadi pesanan: cookie dibuang supaya tidak checkout dua kali.
    cart.reset();
    // VA hanya dikembalikan sekali (POST), jadi disimpan per order_no.
    usePayment().save(res.data.order.order_no, res.data.payment_instructions);
    emit('done', res.data);
    await router.push(`/pesanan/${res.data.order.order_no}`);
  } catch (e) {
    const err = e as { data?: { statusMessage?: string; data?: { code?: string } }; statusMessage?: string };
    const code = err.data?.data?.code;
    error.value =
      code === 'INSUFFICIENT_STOCK'
        ? 'Stok salah satu produk habis. Kurangi jumlah atau hapus produk itu dari keranjang.'
        : err.data?.statusMessage ?? err.statusMessage ?? 'Pesanan gagal dibuat. Coba lagi.';
  } finally {
    busy.value = false;
  }
}
</script>
