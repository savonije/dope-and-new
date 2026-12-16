<script setup>
import Slide from '../Slide.vue'
import { imgUrl } from '../../stats'
const { s } = defineProps({ s: Object })
const hours = (s.totalSec / 3600).toFixed(1).replace('.', ',')
const pill = 'rounded-full px-5.5 py-3.5 font-extrabold'
</script>

<template>
  <Slide bg="var(--color-green)" ink="var(--color-ink)">
    <template #deco>
      <div class="blob -right-[30vmin] -bottom-[40vmin] size-[80vmin] bg-dark" />
    </template>
    <p class="text-[15px] font-semibold opacity-85">Dat was {{ s.playlist.year }}</p>
    <h2 class="text-[clamp(40px,9vw,96px)]">Van gabber tot Gorillaz.</h2>
    <p class="max-w-160 text-[clamp(17px,2.4vw,22px)]">
      {{ s.total }} nummers, {{ hours }} uur, {{ s.people.length }} bijdragers en één playlist met
      {{ s.playlist.saves }} saves. Op naar DOPE & NEW // {{ s.playlist.year + 1 }}.
    </p>
    <div class="flex flex-wrap items-center gap-3.5">
      <a
        class="group flex items-center gap-4 rounded-[10px] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink"
        :href="s.playlist.nextUrl"
      >
        <!-- De cover is 157px breed: niet groter tonen, anders wordt hij wazig. -->
        <img
          v-if="s.playlist.nextCover" :src="imgUrl(s.playlist.nextCover)" alt=""
          class="aspect-square w-[clamp(96px,22vw,150px)] -rotate-3 rounded-md object-cover shadow-[0_12px_30px_#0005] transition-transform duration-200 group-hover:rotate-0"
        />
        <span :class="pill" class="bg-ink text-white">Open de {{ s.playlist.year + 1 }}-playlist</span>
      </a>
      <a
        :class="pill" class="inset-ring-2 inset-ring-current focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink"
        href="#nummers"
      >Bekijk alle nummers ↓</a>
    </div>
  </Slide>
</template>
