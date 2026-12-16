<script setup>
const { items } = defineProps({ items: Array })
const max = Math.max(...items.map(([, n]) => n))
</script>

<template>
  <div class="bars">
    <div v-for="([label, n], i) in items" :key="label" class="bar">
      <span>{{ label }}</span><b :style="{ width: (n / max) * 100 + '%', '--i': i }" /><span>{{ n }}</span>
    </div>
  </div>
</template>

<style scoped>
.bars { display: grid; gap: 9px; width: 100%; }
.bar { display: grid; grid-template-columns: minmax(0, 13em) minmax(0, 1fr) 2.4em; align-items: center; gap: 10px; font-weight: 600; font-size: 15px; }
.bar b { height: 26px; border-radius: 4px; background: currentColor; display: block; transform: scaleX(0); transform-origin: left; }
/* .in zet SlideDeck op de kaart die in beeld is: de balken groeien elke keer dat je erop komt. */
.in .bar b { transform: none; transition: transform 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) calc(0.15s + var(--i) * 70ms); }
.bar span:last-child { text-align: end; font-weight: 800; }
@media (max-width: 560px) {
  .bars { gap: 6px; }
  .bar { grid-template-columns: minmax(0, 44%) minmax(0, 1fr) 1.8em; gap: 8px; font-size: 13px; line-height: 1.2; }
  .bar b { height: 12px; }
}
</style>
