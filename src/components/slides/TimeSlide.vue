<script setup>
import Slide from '../Slide.vue'
import { fmtDuration } from '../../stats'
const props = defineProps({ s: Object })
const h = Math.floor(props.s.totalSec / 3600)
const m = Math.floor((props.s.totalSec % 3600) / 60)
</script>

<template>
  <Slide bg="var(--blue)">
    <template #deco>
      <div class="blob" style="width:60vmin;height:60vmin;background:var(--pink);left:-20vmin;bottom:-25vmin" />
    </template>
    <p class="k">Alles achter elkaar afspelen duurt</p>
    <div class="big">{{ h }} u {{ String(m).padStart(2, '0') }}</div>
    <p class="lead">
      <b>{{ Math.round(s.totalSec / 60) }} minuten</b> muziek. Een gemiddeld nummer duurt
      <b>{{ fmtDuration(s.avgSec) }}</b>, en <b>{{ s.under3 }} nummers</b> zijn binnen drie minuten klaar.
    </p>
  </Slide>
</template>
