import type { PaymentInstructions } from '~/types/api';

const KEY = 'langkah_payment';

/**
 * Order service hanya mengembalikan `payment_instructions` pada respons POST
 * /orders — GET /orders/{no} tidak menyimpannya (dan itu benar: VA adalah hasil
 * pembuatan pesanan). Jadi instruksi disimpan sekali di sessionStorage per
 * order_no, supaya halaman pesanan tetap menampilkannya setelah reload tanpa
 * menambah field uang ke kontrak GET.
 */
export function usePayment() {
  function save(orderNo: string, p: PaymentInstructions) {
    if (import.meta.server) return;
    sessionStorage.setItem(`${KEY}:${orderNo}`, JSON.stringify(p));
  }

  function load(orderNo: string): PaymentInstructions | null {
    if (import.meta.server) return null;
    const raw = sessionStorage.getItem(`${KEY}:${orderNo}`);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as PaymentInstructions;
    } catch {
      return null;
    }
  }

  return { save, load };
}
