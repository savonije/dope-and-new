<script setup>
import Slide from '../Slide.vue'
const { s } = defineProps({ s: Object })
const top = s.artists.slice(0, 6)
const kevinAdders = [...new Set(s.tracks.filter((t) => t.artists.includes('Kevin (rapper)')).map((t) => t.addedBy))]
</script>

<template>
  <Slide bg="var(--color-lime)" ink="var(--color-ink)">
    <template #deco>
      <div class="blob top-[10vmin] -right-[10vmin] size-[46vmin] bg-blue" />
    </template>
    <p class="text-[15px] font-semibold opacity-85">Top artiesten</p>
    <ol class="grid gap-1">
      <li
        v-for="([a, n], i) in top" :key="a"
        class="flex items-baseline gap-4 text-[clamp(24px,4.6vw,44px)] leading-[1.15] font-extrabold tracking-[-0.02em]"
      >
        <span class="w-[1.4em] text-[0.55em] opacity-60">{{ i + 1 }}</span>{{ a }}
        <small class="text-[15px] font-semibold tracking-normal opacity-80">{{ n }} nummers</small>
      </li>
    </ol>
    <p v-if="!kevinAdders.includes('Kevin')" class="max-w-160 text-[clamp(17px,2.4vw,22px)]">
      <b>Plot twist:</b> alle nummers van rapper Kevin zijn toegevoegd door
      {{ kevinAdders.map((p) => p.split(' ')[0]).join(' en ') }}. Kevin zelf voegde er niet één toe.
    </p>
  </Slide>
</template>
