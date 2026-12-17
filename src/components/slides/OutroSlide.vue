<script setup>
import Slide from '../Slide.vue'
import Fireworks from '../Fireworks.vue'
import { imgUrl } from '../../stats'
const { s } = defineProps({ s: Object })
const hours = (s.totalSec / 3600).toFixed(1).replace('.', ',')
const pill = 'rounded-full px-5.5 py-3.5 font-extrabold whitespace-nowrap'
</script>

<template>
  <Slide bg="var(--color-green)" ink="var(--color-ink)">
    <template #deco>
      <div class="blob -right-[30vmin] -bottom-[40vmin] size-[80vmin] bg-dark" />
      <Fireworks />
    </template>
    <p class="text-[15px] font-semibold opacity-85">Dat was {{ s.playlist.year }}</p>
    <h2 class="text-[clamp(40px,9vw,96px)]">Op naar meer DOPE & NEW in {{ s.playlist.year + 1 }}</h2>
    <p class="max-w-160 text-[clamp(17px,2.4vw,22px)]">
      {{ s.total }} nummers, {{ hours }} uur, {{ s.people.length }} bijdragers en één playlist met
      {{ s.playlist.saves }} saves. Op naar DOPE & NEW // {{ s.playlist.year + 1 }}.
    </p>
    <div class="flex flex-wrap items-center gap-3.5">
      <a
        class="group flex flex-wrap items-center gap-4 rounded-[10px] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink"
        :href="s.playlist.nextUrl"
      >
        <span v-if="s.playlist.nextCover" class="relative me-[clamp(83px,18.9vw,130px)] size-[clamp(150px,34.4vw,235px)] shrink-0">
          <span
            class="absolute inset-[4%] grid place-items-center rounded-full bg-[repeating-radial-gradient(circle,#0b0b0b_0_2px,#1d1d1d_2px_4px)] shadow-[0_8px_24px_#0006] in-view:translate-x-[60%] in-view:animate-turn in-view:transition-[translate] in-view:delay-300 in-view:duration-900 in-view:ease-snappy"
          >
            <img :src="imgUrl(s.playlist.nextCover)" alt="" class="size-[38%] rounded-full object-cover" />
          </span>
          <img
            :src="imgUrl(s.playlist.nextCover)" alt=""
            class="relative size-full -rotate-3 rounded-md object-cover shadow-[0_12px_30px_#0005] transition-transform duration-200 group-hover:rotate-0"
          />
        </span>
        <span :class="pill" class="bg-ink text-white">Join de nieuwe {{ s.playlist.year + 1 }}-playlist</span>
      </a>
      <a
        :class="pill" class="bg-green inset-ring-2 inset-ring-current focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink"
        href="#nummers"
      >Bekijk alle {{ s.playlist.year }} nummers ↓</a>
    </div>
  </Slide>
</template>
