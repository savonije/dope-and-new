<script setup>
import Slide from '../Slide.vue'
const props = defineProps({ s: Object })
const top = props.s.artists.slice(0, 6)
const kevinAdders = [...new Set(props.s.tracks.filter((t) => t.artists.includes('Kevin (rapper)')).map((t) => t.addedBy))]
</script>

<template>
  <Slide bg="var(--lime)" ink="#0b0b0b">
    <template #deco>
      <div class="blob" style="width:46vmin;height:46vmin;background:var(--blue);right:-10vmin;top:10vmin" />
    </template>
    <p class="k">Top artiesten</p>
    <ol class="top">
      <li v-for="[a, n] in top" :key="a">{{ a }} <small>{{ n }} nummers</small></li>
    </ol>
    <p v-if="!kevinAdders.includes('Kevin')" class="lead">
      <b>Plot twist:</b> alle nummers van rapper Kevin zijn toegevoegd door
      {{ kevinAdders.map((p) => p.split(' ')[0]).join(' en ') }}. Kevin zelf voegde er niet één toe.
    </p>
  </Slide>
</template>

<style scoped>
.top { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; counter-reset: n; }
.top li { counter-increment: n; display: flex; align-items: baseline; gap: 16px; font-size: clamp(24px, 4.6vw, 44px); font-weight: 900; letter-spacing: -0.02em; line-height: 1.15; }
.top li::before { content: counter(n); font-size: 0.55em; width: 1.4em; opacity: 0.6; }
.top small { font-size: 15px; font-weight: 600; letter-spacing: 0; opacity: 0.8; }
</style>
