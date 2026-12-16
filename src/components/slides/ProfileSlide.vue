<script setup>
import Slide from '../Slide.vue'
defineProps({ s: Object })
</script>

<template>
  <Slide bg="var(--pink)" ink="#1a0010">
    <p class="k">Wie is wie</p>
    <h2>Ieder z'n eigen smaak</h2>
    <div class="cards">
      <article v-for="p in s.profiles" :key="p.name" class="card" :style="{ background: p.color }">
        <em>{{ p.label }}</em>
        <div class="n">{{ p.count }}</div>
        <h3>{{ p.persona }}</h3>
        <p>
          <template v-if="p.topGenres[0][0] !== 'Overig'">Vooral {{ p.topGenres.map(([g, n]) => `${g} (${n})`).join(' en ') }}.</template>
          <template v-if="p.count > 2">{{ ' ' }}Top: {{ p.topArtists.map(([a]) => a).join(', ') }}.</template>
          {{ p.minutes }} min.
        </p>
      </article>
    </div>
  </Slide>
</template>

<style scoped>
.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr)); gap: 10px; width: 100%; }
.card { border-radius: 14px; padding: 14px; color: #0b0b0b; display: grid; gap: 5px; align-content: start; }
.card h3 { font-size: 19px; line-height: 1.1; }
.card .n { font-size: 34px; font-weight: 900; line-height: 1; }
.card p { font-size: 13px; }
.card em { font-style: normal; font-weight: 800; font-size: 13px; background: #0001; border-radius: 99px; padding: 2px 9px; justify-self: start; }
@media (max-width: 560px) {
  .cards { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
  .card { padding: 11px; }
  .card .n { font-size: 26px; }
  .card h3 { font-size: 16px; }
  .card p { font-size: 12px; }
}
</style>
