<script setup>
import Slide from '../Slide.vue'
defineProps({ s: Object })
</script>

<template>
  <Slide bg="var(--green)" ink="#0b0b0b">
    <template #deco>
      <div class="blob" style="width:70vmin;height:70vmin;background:var(--pink);right:-18vmin;top:-14vmin" />
      <div class="blob" style="width:38vmin;height:38vmin;background:#0b0b0b;right:12vmin;bottom:-10vmin" />
    </template>
    <p class="k">Jullie jaar in één playlist</p>
    <h1>DOPE & NEW<br />// {{ s.playlist.year }}<br />Wrapped</h1>
    <p class="lead">
      {{ s.total }} nummers. {{ s.people.length }} mensen die iets toevoegden.
      {{ s.uniqueArtists }} artiesten. Swipe of gebruik de pijltjes.
    </p>
  </Slide>
</template>

<style scoped>
h1 { font-size: clamp(44px, 10vw, 110px); }
</style>
