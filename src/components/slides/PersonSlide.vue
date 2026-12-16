<script setup>
import Slide from '../Slide.vue'
import Bars from '../Bars.vue'
import { fmtDate } from '../../stats'
const { s, p } = defineProps({ s: Object, p: Object })
const [topArtist, topArtistCount] = p.topArtists[0]
// './' in de build, zodat de foto's ook onder <user>.github.io/<repo>/ laden.
const base = import.meta.env.BASE_URL
</script>

<template>
  <Slide :bg="p.color" ink="#0b0b0b">
    <template #deco>
      <div class="rank">{{ p.rank }}</div>
    </template>
    <header class="head">
      <p class="k">Plek {{ p.rank }} van {{ s.people.length }}</p>
      <div class="name-wrap">
        <h2 class="name" :style="{ '--len': p.label.length }">{{ p.label }}</h2>
      </div>
      <p class="persona">{{ p.persona }}</p>
      <div v-if="p.photo" class="photo" :style="{ background: p.color }">
        <img :src="`${base}img/${p.photo}`" alt="" />
      </div>
      <div v-else class="photo initial" :style="{ color: p.color }" aria-hidden="true"><span>{{ p.label[0].toUpperCase() }}</span></div>
    </header>

    <template v-if="p.count > 1">
      <p class="lead">
        <b>{{ p.count }} nummers</b>, {{ Math.round(p.share * 100) }}% van de playlist,
        goed voor {{ p.minutes }} minuten muziek.
      </p>
      <Bars :items="p.genres" />
    </template>
    <div v-else class="solo">
      <p class="k">Het ene nummer</p>
      <p class="title">{{ p.first.title }}</p>
      <p class="lead">van {{ p.first.artists.join(', ') }}, toegevoegd op {{ fmtDate(p.first.addedAt) }}.</p>
    </div>

    <dl class="facts">
      <div v-if="p.count > 1">
        <dt>Eerste nummer</dt>
        <dd>{{ p.first.title }} van {{ p.first.artists[0] }}, {{ fmtDate(p.first.addedAt) }}</dd>
      </div>
      <div v-if="topArtistCount > 1">
        <dt>Meest toegevoegd</dt>
        <dd>{{ topArtist }}, {{ topArtistCount }} keer</dd>
      </div>
      <div v-if="p.topMonth.count > 1">
        <dt>Drukste maand</dt>
        <dd>{{ p.topMonth.label }}, {{ p.topMonth.count }} nummers</dd>
      </div>
      <div v-if="p.weekday">
        <dt>Favoriete dag</dt>
        <dd>{{ p.weekday }}</dd>
      </div>
      <div v-if="p.exclusives">
        <dt>Alleen dankzij {{ p.label }}</dt>
        <dd>{{ p.exclusives }} {{ p.exclusives === 1 ? 'artiest' : 'artiesten' }} in de playlist</dd>
      </div>
    </dl>
  </Slide>
</template>

<style scoped>
.rank {
  position: absolute; right: -0.06em; bottom: -0.22em;
  font: 800 min(80vmin, 620px) / 1 var(--font); letter-spacing: -0.06em;
  color: transparent; -webkit-text-stroke: 2px #0b0b0b2e;
}
.head {
  display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 14px 28px;
  grid-template-areas: "k photo" "name photo" "persona persona";
}
.head .k { grid-area: k; align-self: center; }
.name-wrap { grid-area: name; container-type: inline-size; }
/* Naam vult de beschikbare breedte (cqi). Bricolage 800 is tot ~0,56em per letter breed, vandaar 0,6.
   Korte namen rekenen als 6 letters, zodat "Rob" niet groter wordt dan "Lorenz". */
.name { font-size: min(11rem, calc(100cqi / (max(var(--len), 6) * 0.6))); letter-spacing: -0.04em; line-height: 0.9; }
.persona { grid-area: persona; font-size: clamp(22px, 3.6vw, 34px); font-weight: 400; margin-top: -8px; }
.photo { grid-area: photo; align-self: end; width: 76px; aspect-ratio: 1; border-radius: 12px; overflow: hidden; }
/* Duotoon: zwart-wit foto vermenigvuldigd met de kleur van de persoon, zodat kleur- en zw-foto's één geheel vormen. */
.photo img { width: 100%; height: 100%; object-fit: cover; display: block; filter: grayscale(1) contrast(1.15); mix-blend-mode: multiply; }
/* Zonder foto: de eerste letter, geschaald op de tegel (cqi van .initial). */
.initial { display: grid; place-items: center; background: #0b0b0b; container-type: inline-size; }
.initial span { font-size: 72cqi; font-weight: 800; line-height: 1; }
.solo .title { font-size: clamp(32px, 6vw, 60px); font-weight: 800; line-height: 1; letter-spacing: -0.03em; margin-top: 4px; }
.facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 130px), 1fr)); gap: 14px 20px; margin: 0; width: 100%; }
.facts div { border-top: 3px solid currentColor; padding-top: 8px; }
.facts dt { font-size: 13px; font-weight: 600; opacity: 0.75; }
.facts dd { margin: 2px 0 0; font-size: clamp(14px, 2vw, 17px); font-weight: 700; line-height: 1.2; }

@media (max-width: 560px) {
  .head { gap: 8px 14px; }
  .persona { font-size: 20px; margin-top: -4px; }
  .lead { font-size: 15px; }
  .facts { gap: 10px 16px; }
  .facts div { border-top-width: 2px; padding-top: 6px; }
  .facts dt { font-size: 12px; }
  .facts dd { font-size: 14px; }
}
@media (min-width: 760px) {
  .head { grid-template-areas: "k photo" "name photo" "persona photo"; align-items: end; }
  .photo { width: clamp(180px, 22vw, 250px); }
}
</style>
