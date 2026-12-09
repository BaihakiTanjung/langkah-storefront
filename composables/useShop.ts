// Bentuk data dari service Rust ada di types/api.ts. Di sini hanya hal yang
// berulang di banyak komponen: URL gambar, nama kategori, stok efektif.
import type { Category, Variant } from '~/types/api';

// Foto produk: ilustrasi SVG di public/products/, satu gambar per slug. Semua
// tanpa kaki — katalog ini hanya menjual alas kaki, bukan orang yang memakainya.
// Foto stok gratis yang sempat dipakai semuanya menampilkan kaki di frame, jadi
// diganti ilustrasi sendiri. Ganti ke foto hasil pemotretan sendiri kalau sudah siap.

/**
 * URL gambar untuk sebuah produk.
 *
 * `hero` sengaja diabaikan: nilai di seed masih URL Unsplash lama yang menampilkan
 * kaki, jadi memakai hero berarti bug itu balik lagi. Satu sumber kebenaran =
 * /products/<slug>.svg. Kalau nanti ada foto asli, ganti isi fungsi ini.
 */
export function productImage(slug: string, hero?: string | null): string {
  return `/products/${slug}.svg`;
}

export function categoryName(id: string | null | undefined, cats: Category[] | null | undefined) {
  if (!id) return 'Lainnya';
  return cats?.find((c) => c.id === id)?.name ?? 'Lainnya';
}

/** Stok yang boleh dijual: fisik dikurangi yang sudah ditahan order. */
export function availableStock(stock: number, reserved: number) {
  return Math.max(0, stock - reserved);
}

/** Varian yang cocok untuk kombinasi ukuran+warna; null bila kombinasi tidak ada. */
export function findVariant(variants: Variant[], size: string | null, color: string | null) {
  return variants.find((v) => (v.size ?? null) === size && (v.color ?? null) === color) ?? null;
}

export function unique<T>(values: (T | null)[]): T[] {
  return [...new Set(values.filter((v): v is T => v !== null))];
}
