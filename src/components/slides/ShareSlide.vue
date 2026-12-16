<script setup>
import Slide from '../Slide.vue'
const props = defineProps({ s: Object })
const [first, second] = props.s.profiles
</script>

<template>
  <Slide bg="var(--dark)">
    <p class="k">Wie deelde het meest?</p>
    <h2>{{ first.label }} vulde {{ Math.round(first.share * 100) }}% van de lijst. {{ second.label }} zit hem op de hielen.</h2>
    <div class="share">
      <div v-for="p in s.profiles" :key="p.name" :style="{ flex: p.count, background: p.color }" :title="`${p.label}: ${p.count}`">
        {{ p.share > 0.12 ? Math.round(p.share * 100) + '%' : '' }}
      </div>
    </div>
    <div class="legend">
      <span v-for="p in s.profiles" :key="p.name" :style="{ '--c': p.color }">{{ p.label }} <b>{{ p.count }}</b></span>
    </div>
  </Slide>
</template>

<style scoped>
.share { display: flex; height: 64px; width: 100%; border-radius: 8px; overflow: hidden; clip-path: inset(0 100% 0 0); }
.in .share { clip-path: inset(0); transition: clip-path 1.2s cubic-bezier(0.6, 0, 0.2, 1) 0.2s; }
.share div { display: flex; align-items: flex-end; padding: 6px 8px; font-weight: 900; font-size: 14px; color: #0b0b0b; white-space: nowrap; overflow: hidden; }
.legend { display: flex; flex-wrap: wrap; gap: 8px 20px; font-weight: 600; font-size: 17px; }
.legend span::before { content: ''; display: inline-block; width: 12px; height: 12px; border-radius: 3px; background: var(--c); margin-inline-end: 7px; }
</style>
