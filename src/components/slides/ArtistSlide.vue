<script setup>
import Slide from '../Slide.vue'
import { imgUrl } from '../../stats'
const { s } = defineProps({ s: Object })
const top = s.artists.slice(0, 6)
const step = 180
const delay = (i) => `${200 + (top.length - 1 - i) * step + (i === 0 ? 250 : 0)}ms`
const coverDelay = `${200 + top.length * step + 700}ms`
const twistDelay = `${200 + top.length * step + 1300}ms`
const covers = { 'Kevin (rapper)': 'kevin-de-gier.webp' }
const cover = covers[top[0][0]]
const [name, note] = top[0][0].match(/^(.*?)(?: \((.*)\))?$/).slice(1)
const count = 'text-[15px] font-semibold tracking-normal opacity-80'
const kevinAdders = [...new Set(s.tracks.filter((t) => t.artists.includes('Kevin (rapper)')).map((t) => t.addedBy))]
</script>

<template>
  <Slide bg="var(--color-lime)" ink="var(--color-ink)">
    <template #deco>
      <div class="blob top-[10vmin] -right-[10vmin] size-[55vmin] bg-blue" />
      <img
        v-if="cover" :src="imgUrl(cover)" alt=""
        class="absolute top-16 right-5 size-[125px] scale-0 rotate-12 rounded-md object-cover opacity-0 shadow-[0_12px_30px_#0005] md:top-[14vmin] md:right-[clamp(40px,8vw,140px)] md:size-[250px] md:rounded-lg in-view:scale-100 in-view:-rotate-3 in-view:opacity-100 in-view:transition-[scale,rotate,opacity] in-view:delay-(--d) in-view:duration-700 in-view:ease-[cubic-bezier(0.34,1.7,0.64,1)]"
        :style="{ '--d': coverDelay }"
      />
    </template>
    <p class="text-[15px] font-semibold opacity-85">Top artiesten</p>
    <ol class="grid gap-1">
      <li
        v-for="([a, n], i) in top" :key="a"
        class="flex translate-y-3 items-baseline gap-4 font-extrabold tracking-[-0.02em] opacity-0 in-view:translate-y-0 in-view:opacity-100 in-view:transition-[opacity,translate,scale] in-view:delay-(--d)"
        :class="i === 0
          ? 'origin-left scale-90 text-[clamp(48px,12vw,112px)] leading-none in-view:scale-100 in-view:duration-600 in-view:ease-[cubic-bezier(0.34,1.7,0.64,1)]'
          : 'text-[clamp(24px,4.6vw,44px)] leading-[1.15] in-view:duration-400 in-view:ease-snappy'"
        :style="{ '--d': delay(i) }"
      >
        <span class="shrink-0 text-[0.55em] opacity-60" :class="i === 0 ? 'w-[0.8em]' : 'w-[1.4em]'">{{ i + 1 }}</span>
        <span v-if="i === 0">{{ name }}<small :class="count" class="mt-1.5 block">{{ note ? `${note} · ` : '' }}{{ n }} nummers</small></span>
        <template v-else>{{ a }}<small :class="count">{{ n }} nummers</small></template>
      </li>
    </ol>
    <p
      v-if="!kevinAdders.includes('Kevin')"
      class="max-w-160 text-[clamp(17px,2.4vw,22px)] opacity-0 in-view:opacity-100 in-view:transition-opacity in-view:delay-(--d) in-view:duration-500"
      :style="{ '--d': twistDelay }"
    >
      <b>Plot twist:</b> alle nummers van rapper Kevin zijn toegevoegd door
      super fan Rob en Stefan.
    </p>
  </Slide>
</template>
