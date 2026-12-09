<template>
  <div class="container-langkah grid gap-6 py-8 lg:grid-cols-[1fr_360px]">
    <div>
      <h1 class="text-[22px] font-bold leading-7 tracking-[-0.02em] text-text">Checkout</h1>
      <p class="mt-1 text-[13px] leading-[18px] text-muted">Lengkapi data pengiriman. Pembayaran setelah pesanan dibuat.</p>
      <div class="mt-6">
        <slot />
      </div>
    </div>
    <aside class="lg:sticky lg:top-24 lg:self-start">
      <slot name="summary" />
    </aside>
  </div>
</template>
