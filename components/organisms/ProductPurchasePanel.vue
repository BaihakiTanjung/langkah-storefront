<template>
  <div class="flex flex-col gap-5">
    <div>
      <!-- Brand wajib ada di skema, jadi ini selalu terisi; fallback hanya jaring
           pengaman untuk data pra-migrasi. -->
      <NuxtLink
        v-if="product.brand"
        :to="`/produk?brand=${encodeURIComponent(product.brand)}`"
        class="inline-block text-[12px] uppercase leading-4 tracking-[0.06em] text-muted transition-colors hover:text-text hover:underline"
      >{{ product.brand }}</NuxtLink>
      <p v-else class="text-[12px] uppercase leading-4 tracking-[0.06em] text-muted">Langkah</p>
      <h1 class="mt-1 text-[22px] font-bold leading-7 tracking-[-0.02em] text-text">{{ product.name }}</h1>
      <div class="mt-2 flex items-center gap-3">
        <UiPrice :value="price" :compare-at="product.compare_at_price" />
        <UiBadge :color="stock > 0 ? 'success' : 'error'">
          {{ stock > 0 ? `Stok ${stock}` : 'Stok habis' }}
        </UiBadge>
      </div>
    </div>

    <div v-if="sizes.length">
      <p class="mb-2 text-[13px] font-medium leading-[18px] text-text">Ukuran</p>
      <SizePicker
        v-model="selectedSize"
        :sizes="sizes"
        :disabled="outOfStockSizes"
        @update:model-value="syncColor"
      />
    </div>

    <div v-if="colors.length > 1">
      <p class="mb-2 text-[13px] font-medium leading-[18px] text-text">Warna</p>
      <ColorPicker v-model="selectedColor" :colors="colors" @update:model-value="syncSize" />
    </div>

    <div>
      <p class="mb-2 text-[13px] font-medium leading-[18px] text-text">Jumlah</p>
      <QtyStepper v-model="qty" :max="Math.max(1, Math.min(10, stock))" />
    </div>

    <div class="flex flex-col gap-2 sm:flex-row">
      <UiButton size="lg" block :disabled="!variant || stock === 0" :loading="busy" @click="addToCart">
        <UiIcon name="cart" />
        {{ stock === 0 ? 'Stok habis' : 'Tambah ke keranjang' }}
      </UiButton>
      <UiButton size="lg" variant="outline" block :to="stock === 0 ? undefined : '/keranjang'">
        Lihat keranjang
      </UiButton>
    </div>

    <p v-if="feedback" class="text-[13px]" :class="feedback.ok ? 'text-success' : 'text-error'" role="status">
      {{ feedback.message }}
    </p>

    <TrustBadges />
  </div>
</template>

<script setup lang="ts">
import type { ProductDetail } from '~/types/api';

// Satu-satunya pemilik state ukuran/warna/qty (spec §11): props turun, event naik.
const props = defineProps<{ product: ProductDetail }>();

const cart = useCart();
const busy = ref(false);
const feedback = ref<{ ok: boolean; message: string } | null>(null);

const variants = computed(() => props.product.variants);
const sizes = computed(() => unique(variants.value.map((v) => v.size)));
const colors = computed(() => unique(variants.value.map((v) => v.color)));

const selectedSize = ref<string | null>(sizes.value[0] ?? null);
const selectedColor = ref<string | null>(colors.value[0] ?? null);
const qty = ref(1);

const variant = computed(() => findVariant(variants.value, selectedSize.value, selectedColor.value));
const price = computed(() => variant.value?.price ?? props.product.base_price);
const stock = computed(() => (variant.value ? availableStock(variant.value.stock, variant.value.reserved) : 0));

// Tombol ukuran mati bila tidak ada varian untuk warna terpilih (bukan hilang
// diam-diam), supaya pembeli tahu kombinasinya memang tidak diproduksi.
const outOfStockSizes = computed(() =>
  sizes.value.filter((s) => { const v = findVariant(variants.value, s, selectedColor.value); return !v || availableStock(v.stock, v.reserved) === 0; }),
);

function syncColor() {
  const v = findVariant(variants.value, selectedSize.value, selectedColor.value);
  if (!v) {
    const alt = variants.value.find((x) => x.size === selectedSize.value && availableStock(x.stock, x.reserved) > 0);
    selectedColor.value = alt?.color ?? colors.value[0] ?? null;
  }
  qty.value = 1;
}

function syncSize() {
  const v = findVariant(variants.value, selectedSize.value, selectedColor.value);
  if (!v) {
    const alt = variants.value.find((x) => x.color === selectedColor.value && availableStock(x.stock, x.reserved) > 0);
    selectedSize.value = alt?.size ?? sizes.value[0] ?? null;
  }
  qty.value = 1;
}

async function addToCart() {
  if (!variant.value) return;
  busy.value = true;
  feedback.value = null;
  try {
    await cart.add({
      sku: variant.value.sku,
      product_slug: props.product.slug,
      name: props.product.name,
      price: variant.value.price,
      size: variant.value.size,
      color: variant.value.color,
      image: productImage(props.product.slug, props.product.hero_image),
      qty: qty.value,
    });
    feedback.value = { ok: true, message: 'Ditambahkan ke keranjang.' };
  } catch (e) {
    const err = e as { data?: { statusMessage?: string }; statusMessage?: string };
    feedback.value = {
      ok: false,
      message: err.data?.statusMessage ?? err.statusMessage ?? 'Gagal menambah ke keranjang.',
    };
  } finally {
    busy.value = false;
  }
}
</script>
