<script setup>
defineProps({ bg: String, ink: { type: String, default: '#fff' } })
</script>

<template>
  <section
    class="relative flex h-full flex-col justify-center-safe overflow-x-hidden overflow-y-auto px-[clamp(20px,6vw,72px)] pt-[clamp(24px,5svh,56px)] pb-22"
    :style="{ background: bg, color: ink }"
  >
    <!-- Blobs steken bewust buiten de kaart; deze laag knipt ze af zodat de kaart zelf niet horizontaal scrollt. -->
    <div class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true"><slot name="deco" /></div>
    <div class="relative z-1 flex max-w-250 flex-col gap-[clamp(12px,2.4svh,22px)]"><slot /></div>
  </section>
</template>
