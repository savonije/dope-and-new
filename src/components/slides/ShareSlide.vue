<script setup>
import Slide from '../Slide.vue'
const { s } = defineProps({ s: Object })
const [first, second] = s.profiles
</script>

<template>
  <Slide bg="var(--color-dark)">
    <p class="text-[15px] font-semibold opacity-85">Wie deelde het meest?</p>
    <h2>{{ first.label }} vulde {{ Math.round(first.share * 100) }}% van de lijst. {{ second.label }} zit hem op de hielen.</h2>
    <!-- Wordt van links naar rechts onthuld zodra de kaart in beeld komt. -->
    <div
      class="flex h-16 w-full overflow-hidden rounded-lg [clip-path:inset(0_100%_0_0)] in-view:[clip-path:inset(0)] in-view:transition-[clip-path] in-view:delay-200 in-view:duration-1200 in-view:ease-[cubic-bezier(0.6,0,0.2,1)]"
    >
      <div
        v-for="p in s.profiles" :key="p.name"
        class="flex items-end overflow-hidden px-2 py-1.5 text-[14px] font-extrabold whitespace-nowrap text-ink"
        :style="{ flex: p.count, background: p.color }" :title="`${p.label}: ${p.count}`"
      >
        {{ p.share > 0.12 ? Math.round(p.share * 100) + '%' : '' }}
      </div>
    </div>
    <div class="flex flex-wrap gap-x-5 gap-y-2 text-[17px] font-semibold">
      <span v-for="p in s.profiles" :key="p.name">
        <i class="me-[7px] inline-block size-3 rounded-[3px]" :style="{ background: p.color }" />{{ p.label }} <b>{{ p.count }}</b>
      </span>
    </div>
  </Slide>
</template>
