/**
 * Panggil `fire()` sekali saat elemen yang di-bind ke ref hasil fungsi ini masuk
 * viewport (dengan `rootMargin` 200px, jadi fetch mulai sebelum section benar-
 * benar terlihat → skeleton tidak sempat berkedip).
 *
 * Mengembalikan **function ref**, bukan ref objek: ref objek di dalam `v-for`
 * dikumpulkan Vue jadi array, dan `IntersectionObserver.observe(array)` melempar
 * TypeError (seluruh halaman jadi 500 saat hydrate). Function ref menerima
 * elemen langsung di scope mana pun.
 *
 * Di server `fire()` tidak pernah dipanggil; di browser tanpa `IntersectionObserver`
 * elemen langsung dianggap terlihat (`fire()` seketika), jadi tidak ada section
 * yang menggantung selamanya.
 * ponytail: satu observer per section, tanpa polyfill.
 */
export function useInView(fire: () => unknown, rootMargin = '200px') {
  let io: IntersectionObserver | undefined;
  let done = false;

  function fireOnce() {
    if (done) return;
    done = true;
    io?.disconnect();
    fire();
  }

  function setEl(el: unknown) {
    const node = el as Element | null;
    if (!node || !node.nodeType) return;
    if (typeof IntersectionObserver === 'undefined') return fireOnce();
    io ??= new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) fireOnce();
      },
      { rootMargin },
    );
    // Elemen bisa datang lebih dari sekali (v-for re-render): observe yang baru.
    io.disconnect();
    io.observe(node);
  }

  onBeforeUnmount(() => {
    io?.disconnect();
    io = undefined;
    done = true;
  });

  return setEl;
}
