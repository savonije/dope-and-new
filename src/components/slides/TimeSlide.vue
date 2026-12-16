<script setup>
import Slide from '../Slide.vue'
import { fmtDuration } from '../../stats'
const { s } = defineProps({ s: Object })
const h = Math.floor(s.totalSec / 3600)
const m = Math.floor((s.totalSec % 3600) / 60)
</script>

<template>
  <Slide bg="var(--color-blue)">
    <template #deco>
      <div class="blob -bottom-[25vmin] -left-[20vmin] size-[60vmin] bg-pink" />
      <div class="blob -top-[12vmin] -right-[14vmin] size-[48vmin] bg-lime" />
    </template>
    <p class="text-[15px] font-semibold opacity-85">Alles achter elkaar afspelen duurt</p>
    <div class="text-[clamp(64px,16vw,170px)] leading-[0.9] font-extrabold tracking-[-0.04em]">{{ h }} u {{ String(m).padStart(2, '0') }}</div>
    <p class="max-w-160 text-[clamp(17px,2.4vw,22px)]">
      <b>{{ Math.round(s.totalSec / 60) }} minuten</b> muziek. Een gemiddeld nummer duurt
      <b>{{ fmtDuration(s.avgSec) }}</b>, en <b>{{ s.under3 }} nummers</b> zijn binnen drie minuten klaar.
    </p>
  </Slide>
</template>
