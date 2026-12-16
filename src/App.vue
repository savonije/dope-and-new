<script setup>
import { buildStats } from './stats'
import SlideDeck from './components/SlideDeck.vue'
import TrackList from './components/TrackList.vue'
import IntroSlide from './components/slides/IntroSlide.vue'
import TimeSlide from './components/slides/TimeSlide.vue'
import GenreSlide from './components/slides/GenreSlide.vue'
import ArtistSlide from './components/slides/ArtistSlide.vue'
import ShareSlide from './components/slides/ShareSlide.vue'
import PersonSlide from './components/slides/PersonSlide.vue'
import TimelineSlide from './components/slides/TimelineSlide.vue'
import RecordSlide from './components/slides/RecordSlide.vue'
import OutroSlide from './components/slides/OutroSlide.vue'

const stats = buildStats()
// Na "wie deelde het meest" krijgt elke bijdrager een eigen kaart.
const slides = [IntroSlide, TimeSlide, GenreSlide, ArtistSlide, ShareSlide, ...stats.profiles.map((p) => [PersonSlide, p]), TimelineSlide, RecordSlide, OutroSlide]
  .map((x) => [].concat(x))
</script>

<template>
  <SlideDeck>
    <component :is="slide" v-for="([slide, p], i) in slides" :key="i" :s="stats" :p="p" />
  </SlideDeck>
  <TrackList :s="stats" />
  <footer class="foot">
    <p>
      Gemaakt van de playlist
      <a :href="stats.playlist.url">{{ stats.playlist.name }}</a>,
      stand van {{ stats.playlist.snapshot.split('-').reverse().join('-') }}.
      Genres zijn handmatig ingedeeld per artiest.
    </p>
  </footer>
</template>

<style scoped>
.foot { padding: 32px clamp(20px, 6vw, 72px) 48px; font-size: 14px; opacity: 0.7; }
.foot a { color: var(--green); }
</style>
