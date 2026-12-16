<script setup>
defineProps({ bg: String, ink: { type: String, default: '#fff' } })
</script>

<template>
  <section class="s" :style="{ background: bg, color: ink }">
    <div class="deco" aria-hidden="true"><slot name="deco" /></div>
    <div class="body"><slot /></div>
  </section>
</template>

<style scoped>
.s {
  position: relative; overflow: hidden auto; height: 100%;
  padding: clamp(24px, 5svh, 56px) clamp(20px, 6vw, 72px) 88px;
  display: flex; flex-direction: column; justify-content: safe center;
}
/* Blobs steken bewust buiten de kaart; deze laag knipt ze af zodat de kaart zelf niet horizontaal scrollt. */
.deco { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
.body { position: relative; z-index: 1; max-width: 1000px; display: flex; flex-direction: column; gap: clamp(12px, 2.4svh, 22px); }
</style>
