<script setup>
import Slide from '../Slide.vue'
import Bars from '../Bars.vue'
const { s } = defineProps({ s: Object })
const list = s.genres.filter(([g]) => g !== 'Overig')
</script>

<template>
  <Slide bg="var(--color-orange)" ink="#1a0b00">
    <p class="text-[15px] font-semibold opacity-85">Top genres</p>
    <h2>{{ list[0][0] }} wint, nipt.<br />{{ list[1][0] }} zit erop.</h2>
    <Bars :items="list" />
  </Slide>
</template>
