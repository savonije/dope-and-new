<script setup>
import Slide from '../Slide.vue'
import { fmtDuration, fmtDate } from '../../stats'
const props = defineProps({ s: Object })
const pct = (n) => Math.round((n / props.s.total) * 100)
const [day, dayCount] = props.s.busiestDay
const records = [
  [fmtDuration(props.s.longest.duration), `Langste nummer: ${props.s.longest.title} van ${props.s.longest.artists[0]}`],
  [fmtDuration(props.s.shortest.duration), `Kortste nummer: een blues-oudje van ${props.s.shortest.artists[0]}`],
  [props.s.collabs, `nummers zijn samenwerkingen of features (${pct(props.s.collabs)}%)`],
  [props.s.oneTimers, `van de ${props.s.uniqueArtists} artiesten komen maar één keer voor`],
  [props.s.explicit, `nummers met explicit-label (${pct(props.s.explicit)}%)`],
  [dayCount, `nummers op één dag, ${fmtDate(day)}: de drukste dag van het jaar`],
]
</script>

<template>
  <Slide bg="var(--yellow)" ink="#1a1200">
    <p class="k">Records</p>
    <h2>De gekke cijfers</h2>
    <div class="rec">
      <div v-for="[n, txt] in records" :key="txt"><b>{{ n }}</b><p>{{ txt }}</p></div>
    </div>
  </Slide>
</template>

<style scoped>
.rec { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 18px 28px; width: 100%; }
.rec div { border-top: 3px solid currentColor; padding-top: 10px; }
.rec b { display: block; font-size: clamp(34px, 6vw, 56px); font-weight: 900; line-height: 1; letter-spacing: -0.03em; }
.rec p { font-size: 15px; margin-top: 6px; }
@media (max-width: 560px) {
  .rec { grid-template-columns: 1fr 1fr; gap: 14px 16px; }
  .rec div { border-top-width: 2px; padding-top: 6px; }
  .rec p { font-size: 13px; line-height: 1.3; margin-top: 4px; }
}
</style>
