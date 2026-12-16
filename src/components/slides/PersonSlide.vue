<script setup>
import Slide from '../Slide.vue'
import Bars from '../Bars.vue'
import { fmtDate, imgUrl } from '../../stats'
const { s, p } = defineProps({ s: Object, p: Object })
const [topArtist, topArtistCount] = p.topArtists[0]
// Alleen feitjes die bij deze persoon iets zeggen.
const facts = [
  p.count > 1 && ['Eerste nummer', `${p.first.title} van ${p.first.artists[0]}, ${fmtDate(p.first.addedAt)}`],
  topArtistCount > 1 && ['Meest toegevoegd', `${topArtist}, ${topArtistCount} keer`],
  p.topMonth.count > 1 && ['Drukste maand', `${p.topMonth.label}, ${p.topMonth.count} nummers`],
  p.weekday && ['Favoriete dag', p.weekday],
  p.exclusives && [`Alleen dankzij ${p.label}`, `${p.exclusives} ${p.exclusives === 1 ? 'artiest' : 'artiesten'} in de playlist`],
].filter(Boolean)
</script>

<template>
  <Slide :bg="p.color" ink="var(--color-ink)">
    <template #deco>
      <div class="absolute -right-[0.06em] -bottom-[0.22em] text-[min(80vmin,620px)] leading-none font-extrabold tracking-[-0.06em] text-transparent [-webkit-text-stroke:2px_#0b0b0b2e]">{{ p.rank }}</div>
    </template>

    <!-- Mobiel: foto naast label en naam, persona eronder over de hele breedte. Vanaf md: foto naast alle drie. -->
    <header class="grid grid-cols-[minmax(0,1fr)_auto] gap-x-3.5 gap-y-2 xs:gap-x-7 xs:gap-y-3.5 md:items-end">
      <p class="col-start-1 row-start-1 self-center text-[15px] font-semibold opacity-85">Plek {{ p.rank }} van {{ s.people.length }}</p>
      <div class="@container col-start-1 row-start-2">
        <!-- Naam vult de beschikbare breedte (cqi). Bricolage 800 is tot ~0,56em per letter breed, vandaar 0,6.
             Korte namen rekenen als 6 letters, zodat "Rob" niet groter wordt dan "Lorenz". -->
        <h2
          class="text-[min(11rem,calc(100cqi/(max(var(--len),6)*0.6)))] leading-[0.9] tracking-[-0.04em]"
          :style="{ '--len': p.label.length }"
        >{{ p.label }}</h2>
      </div>
      <p class="col-span-2 row-start-3 -mt-1 text-[20px] font-normal xs:-mt-2 xs:text-[clamp(22px,3.6vw,34px)] md:col-span-1">{{ p.persona }}</p>
      <div
        class="col-start-2 row-span-2 row-start-1 aspect-square w-19 self-end overflow-hidden rounded-xl md:row-span-3 md:w-[clamp(180px,22vw,250px)]"
        :style="{ background: p.color }"
      >
        <!-- Duotoon: zwart-wit foto vermenigvuldigd met de kleur van de persoon, zodat kleur- en zw-foto's één geheel vormen. -->
        <img v-if="p.photo" :src="imgUrl(p.photo)" alt="" class="size-full object-cover mix-blend-multiply contrast-115 grayscale" />
        <!-- Zonder foto: de eerste letter, geschaald op de tegel. -->
        <div v-else class="@container grid size-full place-items-center bg-ink" :style="{ color: p.color }" aria-hidden="true">
          <span class="text-[72cqi] leading-none font-extrabold">{{ p.label[0].toUpperCase() }}</span>
        </div>
      </div>
    </header>

    <template v-if="p.count > 1">
      <p class="max-w-160 text-[15px] xs:text-[clamp(17px,2.4vw,22px)]">
        <b>{{ p.count }} nummers</b>, {{ Math.round(p.share * 100) }}% van de playlist,
        goed voor {{ p.minutes }} minuten muziek.
      </p>
      <Bars :items="p.genres" />
    </template>
    <div v-else>
      <p class="text-[15px] font-semibold opacity-85">Het ene nummer</p>
      <p class="mt-1 text-[clamp(32px,6vw,60px)] leading-none font-extrabold tracking-[-0.03em]">{{ p.first.title }}</p>
      <p class="max-w-160 text-[15px] xs:text-[clamp(17px,2.4vw,22px)]">van {{ p.first.artists.join(', ') }}, toegevoegd op {{ fmtDate(p.first.addedAt) }}.</p>
    </div>

    <dl class="grid w-full grid-cols-[repeat(auto-fit,minmax(min(100%,130px),1fr))] gap-x-4 gap-y-2.5 xs:gap-x-5 xs:gap-y-3.5">
      <div v-for="[label, value] in facts" :key="label" class="border-t-2 pt-1.5 xs:border-t-3 xs:pt-2">
        <dt class="text-[12px] font-semibold opacity-75 xs:text-[13px]">{{ label }}</dt>
        <dd class="mt-0.5 text-[14px] leading-[1.2] font-bold xs:text-[clamp(14px,2vw,17px)]">{{ value }}</dd>
      </div>
    </dl>
  </Slide>
</template>
