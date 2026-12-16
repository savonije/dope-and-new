<script setup>
import Slide from '../Slide.vue'
const props = defineProps({ s: Object })
const list = props.s.genres.filter(([g]) => g !== 'Overig')
const max = list[0][1]
</script>

<template>
  <Slide bg="var(--orange)" ink="#1a0b00">
    <p class="k">Top genres</p>
    <h2>{{ list[0][0] }} wint, nipt.<br />{{ list[1][0] }} zit erop.</h2>
    <div class="bars">
      <div v-for="[g, n] in list" :key="g" class="bar">
        <span>{{ g }}</span><b :style="{ width: (n / max) * 100 + '%' }" /><span>{{ n }}</span>
      </div>
    </div>
    <p class="k">Genres ingedeeld op basis van de artiesten; Spotify toont ze niet bij een playlist.</p>
  </Slide>
</template>

<style scoped>
.bars { display: grid; gap: 9px; width: 100%; }
.bar { display: grid; grid-template-columns: minmax(0, 13em) minmax(0, 1fr) 2.4em; align-items: center; gap: 10px; font-weight: 600; font-size: 15px; }
.bar b { height: 26px; border-radius: 4px; background: currentColor; display: block; }
.bar span:last-child { text-align: end; font-weight: 900; }
@media (max-width: 560px) {
  .bar { grid-template-columns: minmax(0, 1fr) 2.4em; }
  .bar b { grid-column: 1 / -1; grid-row: 2; height: 14px; }
}
</style>
