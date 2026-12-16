<script setup>
import Slide from '../Slide.vue'
const { s } = defineProps({ s: Object })
const peak = s.peakMonth
const max = peak.count
</script>

<template>
  <Slide bg="var(--color-blue)">
    <p class="text-[15px] font-semibold opacity-85">Nummers toegevoegd per maand</p>
    <h2>{{ peak.label === 'nov' ? 'November' : peak.label }} ging los: {{ peak.count }} nummers</h2>
    <div class="flex h-[min(36vh,260px)] w-full items-end gap-[clamp(4px,1vw,10px)]">
      <div
        v-for="(m, i) in s.months" :key="m.key"
        class="flex h-full flex-1 flex-col items-center justify-end gap-1.5 text-[12px] font-semibold whitespace-nowrap"
      >
        <span class="text-[14px] font-extrabold">{{ m.count }}</span>
        <b
          class="block w-full origin-bottom scale-y-0 rounded-t in-view:scale-y-100 in-view:transition-transform in-view:duration-800 in-view:ease-snappy"
          :class="m.key === peak.key ? 'bg-orange' : 'bg-lime'"
          :style="{ height: (m.count / max) * 80 + '%', transitionDelay: `${150 + i * 45}ms` }"
        />{{ m.label }}
      </div>
    </div>
    <p class="max-w-160 text-[clamp(17px,2.4vw,22px)]">Rond half november kwamen er binnen een week 17 nummers bij, 14 daarvan van Stefan. De zomer was stiller, met een dip in september.</p>
  </Slide>
</template>
