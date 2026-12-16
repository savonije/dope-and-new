<script setup>
import Slide from '../Slide.vue'
import { fmtDuration, fmtDate } from '../../stats'
const { s } = defineProps({ s: Object })
const pct = (n) => Math.round((n / s.total) * 100)
const [day, dayCount] = s.busiestDay
const records = [
  [fmtDuration(s.longest.duration), `Langste nummer: ${s.longest.title} van ${s.longest.artists[0]}`],
  [fmtDuration(s.shortest.duration), `Kortste nummer: een blues-oudje van ${s.shortest.artists[0]}`],
  [s.collabs, `nummers zijn samenwerkingen of features (${pct(s.collabs)}%)`],
  [s.oneTimers, `van de ${s.uniqueArtists} artiesten komen maar één keer voor`],
  [s.explicit, `nummers met explicit-label (${pct(s.explicit)}%)`],
  [dayCount, `nummers op één dag, ${fmtDate(day)}: de drukste dag van het jaar`],
]
</script>

<template>
  <Slide bg="var(--color-yellow)" ink="#1a1200">
    <p class="text-[15px] font-semibold opacity-85">Records</p>
    <h2>De gekke cijfers</h2>
    <div class="grid w-full grid-cols-2 gap-x-4 gap-y-3.5 xs:grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] xs:gap-x-7 xs:gap-y-4.5">
      <div v-for="[n, txt] in records" :key="txt" class="border-t-2 pt-1.5 xs:border-t-3 xs:pt-2.5">
        <b class="block text-[clamp(34px,6vw,56px)] leading-none font-extrabold tracking-[-0.03em]">{{ n }}</b>
        <p class="mt-1 text-[13px] leading-[1.3] xs:mt-1.5 xs:text-[15px] xs:leading-[1.45]">{{ txt }}</p>
      </div>
    </div>
  </Slide>
</template>
