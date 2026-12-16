<script setup>
import Slide from '../Slide.vue'
const { s } = defineProps({ s: Object })
const peak = s.peakMonth
const WEEKS = 52
const start = Date.UTC(s.playlist.year, 0, 1)
const weekOf = (date) => Math.min(WEEKS - 1, Math.floor((Date.parse(date) - start) / 864e5 / 7))
const weeks = Array.from({ length: WEEKS }, () => [])
for (const t of s.tracks) weeks[weekOf(t.addedAt)].push(t)
const counts = weeks.map((w) => w.length)
const max = Math.max(...counts)
const peakWeek = counts.indexOf(max)
const [peakName, peakNameCount] = Object.entries(Object.groupBy(weeks[peakWeek], (t) => t.addedBy))
  .map(([name, list]) => [name, list.length])
  .sort((a, b) => b[1] - a[1])[0]
const peakLabel = s.profiles.find((p) => p.name === peakName).label
const at = (week) => `${((week + 0.5) / WEEKS) * 100}%`
const reach = (week) => `${150 + Math.round((1440 * (week + 0.5)) / WEEKS)}ms`
const monthLabels = s.months.map((m) => ({ ...m, left: `${(weekOf(`${m.key}-01`) / WEEKS) * 100}%` }))
</script>

<template>
  <Slide bg="var(--color-blue)">
    <p class="text-[15px] font-semibold opacity-85">Het jaar als geluidsgolf, week voor week</p>
    <h2>{{ peak.label === 'nov' ? 'November' : peak.label }} ging los: {{ peak.count }} nummers</h2>
    <div class="w-full">
      <div class="relative h-[min(34svh,240px)]">
        <i class="absolute inset-x-0 top-1/2 h-px bg-white/35" />
        <div class="relative flex h-full items-center gap-px xs:gap-[3px]">
          <b
            v-for="(n, i) in counts" :key="i"
            class="flex-1 scale-y-0 rounded-full bg-lime in-view:scale-y-100 in-view:transition-[scale,background-color] in-view:delay-(--d) in-view:duration-500 in-view:ease-snappy"
            :class="{ 'in-view:bg-orange': i === peakWeek }"
            :style="{ height: `max(3px, ${(n / max) * 100}%)`, '--d': reach(i) }"
          />
        </div>
        <p
          class="absolute top-0 w-max -translate-x-full pe-3 text-end text-[13px] leading-[1.25] font-bold opacity-0 xs:text-[15px] in-view:opacity-100 in-view:transition-opacity in-view:delay-(--d) in-view:duration-300"
          :style="{ left: at(peakWeek), '--d': reach(peakWeek) }"
        >
          <span class="block text-[clamp(28px,5vw,44px)] leading-none font-extrabold text-orange">{{ max }}</span>
          nummers in één week,<br />{{ peakNameCount }} van {{ peakLabel }}
        </p>
        <i class="pointer-events-none absolute inset-y-0 left-0 z-1 -ml-px w-0.5 rounded-full bg-white opacity-0 in-view:animate-playhead">
          <i class="absolute -top-1 -left-[5px] size-3 rounded-full bg-white" />
        </i>
      </div>
      <div class="relative mt-2 h-4 text-[12px] font-semibold opacity-80">
        <span v-for="(m, i) in monthLabels" :key="m.key" class="absolute" :class="{ 'max-xs:hidden': i % 2 }" :style="{ left: m.left }">{{ m.label }}</span>
      </div>
    </div>
    <p class="max-w-160 text-[clamp(17px,2.4vw,22px)]">
      Het jaar begon met een vliegende start: {{ counts[0] }} nummers in de eerste week.
      Daarna bleef het lang rustig, tot die ene week in november.
    </p>
  </Slide>
</template>
