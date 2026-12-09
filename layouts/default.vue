<template>
  <div class="flex min-h-dvh flex-col bg-bg">
    <TopStrip />
    <SiteHeader />
    <!-- pb di main = ruang untuk ChatFab yang fixed: tanpa ini kontrol terakhir
         di bawah dokumen (pagination /produk) bisa berhenti tepat di bawah FAB. -->
    <main id="konten" class="flex-1 pb-[calc(4.5rem+env(safe-area-inset-bottom))]">
      <slot />
    </main>
    <SiteFooter />
    <ChatFab />
    <UToaster />
  </div>
</template>
