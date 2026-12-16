<script setup>
import Slide from '../Slide.vue'
defineProps({ s: Object })
</script>

<template>
  <Slide bg="var(--color-green)" ink="var(--color-ink)">
    <template #deco>
      <div class="blob -top-[14vmin] -right-[18vmin] size-[70vmin] bg-pink" />
      <div class="blob right-[12vmin] -bottom-[10vmin] size-[38vmin] bg-ink" />
    </template>
    <p class="text-[15px] font-semibold opacity-85">Jullie jaar in één playlist</p>
    <h1 class="text-[clamp(44px,10vw,110px)]">DOPE & NEW<br />// {{ s.playlist.year }}<br />Wrapped</h1>
    <p class="max-w-160 text-[clamp(17px,2.4vw,22px)]">
      {{ s.total }} nummers. {{ s.people.length }} mensen die iets toevoegden.
      {{ s.uniqueArtists }} artiesten. Swipe of gebruik de pijltjes.
    </p>
  </Slide>
</template>
