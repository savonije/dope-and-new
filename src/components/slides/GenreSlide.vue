<script setup>
import Slide from '../Slide.vue'
import Bars from '../Bars.vue'
const { s } = defineProps({ s: Object })
const list = s.genres.filter(([g]) => g !== 'Overig').map(([g, n]) => [g, n, s.profiles
  .map((p) => ({ label: p.label, color: p.color, n: s.tracks.filter((t) => t.genre === g && t.addedBy === p.name).length }))
  .filter((part) => part.n)])
const legend = s.profiles.filter((p) => list.some(([, , parts]) => parts.some((part) => part.label === p.label)))
</script>

<template>
  <Slide bg="#2a0e04" ink="#fff4ec">
    <template #deco>
      <div class="blob -right-[12vmin] -bottom-[28vmin] hidden size-[46vmin] bg-orange xl:block" />
    </template>
    <p class="text-[15px] font-semibold text-orange">Top genres</p>
    <h2>{{ list[0][0] }} wint, nipt.<br />{{ list[1][0] }} zit erop.</h2>
    <ul class="flex flex-wrap gap-x-3.5 gap-y-1 text-[13px] font-semibold xs:gap-x-5 xs:text-[15px]">
      <li v-for="p in legend" :key="p.name" class="flex items-center gap-1.5">
        <i class="size-3 rounded-full xs:size-3.5" :style="{ background: p.color }" />{{ p.label }}
      </li>
    </ul>
    <Bars :items="list" />
  </Slide>
</template>
