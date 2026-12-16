<script setup>
import Slide from '../Slide.vue'
const props = defineProps({ s: Object })
const hours = (props.s.totalSec / 3600).toFixed(1).replace('.', ',')
</script>

<template>
  <Slide bg="var(--green)" ink="#0b0b0b">
    <template #deco>
      <div class="blob" style="width:80vmin;height:80vmin;background:#121212;right:-30vmin;bottom:-40vmin" />
    </template>
    <p class="k">Dat was {{ s.playlist.year }}</p>
    <h2 class="end">Van gabber tot Gorillaz.</h2>
    <p class="lead">
      {{ s.total }} nummers, {{ hours }} uur, {{ s.people.length }} bijdragers en één playlist met
      {{ s.playlist.saves }} saves. Op naar DOPE & NEW // {{ s.playlist.year + 1 }}.
    </p>
    <a class="cta" href="#nummers">Bekijk alle nummers ↓</a>
  </Slide>
</template>

<style scoped>
.end { font-size: clamp(40px, 9vw, 96px); }
.cta { align-self: flex-start; background: #0b0b0b; color: #fff; font-weight: 800; padding: 14px 22px; border-radius: 99px; text-decoration: none; }
</style>
