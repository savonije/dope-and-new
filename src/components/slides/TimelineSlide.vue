<script setup>
import Slide from '../Slide.vue'
const props = defineProps({ s: Object })
const peak = props.s.peakMonth
const max = peak.count
</script>

<template>
  <Slide bg="var(--blue)">
    <p class="k">Nummers toegevoegd per maand</p>
    <h2>{{ peak.label === 'nov' ? 'November' : peak.label }} ging los: {{ peak.count }} nummers</h2>
    <div class="tl">
      <div v-for="m in s.months" :key="m.key" :class="{ pk: m.key === peak.key }">
        <span>{{ m.count }}</span><b :style="{ height: (m.count / max) * 80 + '%' }" />{{ m.label }}
      </div>
    </div>
    <p class="lead">Rond half november kwamen er binnen een week 17 nummers bij, 14 daarvan van Stefan. De zomer was stiller, met een dip in september.</p>
  </Slide>
</template>

<style scoped>
.tl { display: flex; align-items: flex-end; gap: clamp(4px, 1vw, 10px); height: min(36vh, 260px); width: 100%; }
.tl div { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; height: 100%; gap: 6px; font-size: 12px; font-weight: 600; white-space: nowrap; }
.tl b { display: block; width: 100%; background: var(--lime); border-radius: 4px 4px 0 0; }
.tl .pk b { background: var(--orange); }
.tl span { font-weight: 900; font-size: 14px; }
</style>
