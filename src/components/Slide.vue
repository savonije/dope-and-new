<script setup>
defineProps({ bg: String, ink: { type: String, default: '#fff' } })
</script>

<template>
  <section class="s" :style="{ background: bg, color: ink }">
    <slot name="deco" />
    <div class="body"><slot /></div>
  </section>
</template>

<style scoped>
.s {
  position: relative; overflow-x: hidden; overflow-y: auto; height: 100%;
  padding: 56px clamp(20px, 6vw, 72px) 96px;
  display: flex; flex-direction: column; justify-content: safe center;
}
.s :deep(.blob) { position: absolute; }
.body { position: relative; z-index: 1; max-width: 1000px; display: flex; flex-direction: column; gap: 22px; }
</style>
