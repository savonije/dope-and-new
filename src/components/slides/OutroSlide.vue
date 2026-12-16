<script setup>
import Slide from '../Slide.vue'
const { s } = defineProps({ s: Object })
const hours = (s.totalSec / 3600).toFixed(1).replace('.', ',')
const base = import.meta.env.BASE_URL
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
    <div class="ctas">
      <a class="next" :href="s.playlist.nextUrl">
        <img v-if="s.playlist.nextCover" :src="`${base}img/${s.playlist.nextCover}`" alt="" />
        <span class="cta">Open de {{ s.playlist.year + 1 }}-playlist</span>
      </a>
      <a class="cta alt" href="#nummers">Bekijk alle nummers ↓</a>
    </div>
  </Slide>
</template>

<style scoped>
.end { font-size: clamp(40px, 9vw, 96px); }
.ctas { display: flex; flex-wrap: wrap; align-items: center; gap: 14px; }
.next { display: flex; align-items: center; gap: 16px; text-decoration: none; border-radius: 10px; }
/* De cover is 157px breed: niet groter tonen, anders wordt hij wazig. */
.next img { width: clamp(96px, 22vw, 150px); aspect-ratio: 1; object-fit: cover; border-radius: 6px; box-shadow: 0 12px 30px #0005; transform: rotate(-3deg); transition: transform 0.2s; }
.next:hover img { transform: rotate(0); }
.cta { background: #0b0b0b; color: #fff; font-weight: 800; padding: 14px 22px; border-radius: 99px; text-decoration: none; }
.cta.alt { background: none; color: inherit; box-shadow: inset 0 0 0 2px currentColor; }
.cta:focus-visible, .next:focus-visible { outline: 3px solid #0b0b0b; outline-offset: 3px; }
</style>
