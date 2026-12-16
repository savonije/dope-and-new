<script setup>
import { ref, computed } from 'vue'
import { fmtDuration, fmtDate } from '../stats'
import contributors from '../data/contributors.json'

const { s } = defineProps({ s: Object })
const q = ref('')
const who = ref('')
const genre = ref('')
const sortKey = ref('pos')
const asc = ref(true)

const label = (name) => contributors[name]?.label || name
const cols = [
  ['pos', '#'],
  ['title', 'Nummer'],
  ['genre', 'Genre'],
  ['addedBy', 'Toegevoegd door'],
  ['addedAt', 'Datum'],
  ['duration', 'Duur'],
]
const narrowHidden = (k) => (k === 'genre' || k === 'addedAt') && 'max-sm:hidden'
const field = 'min-h-11 rounded-full border border-line bg-field px-4 py-[11px] text-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-green'

const rows = computed(() => {
  const needle = q.value.trim().toLowerCase()
  const list = s.tracks.filter(
    (t) =>
      (!who.value || t.addedBy === who.value) &&
      (!genre.value || t.genre === genre.value) &&
      (!needle || (t.title + ' ' + t.artists.join(' ')).toLowerCase().includes(needle)),
  )
  const k = sortKey.value
  return [...list].sort((a, b) => {
    const r = typeof a[k] === 'number' ? a[k] - b[k] : String(a[k]).localeCompare(String(b[k]))
    return asc.value ? r : -r
  })
})

const sortBy = (k) => {
  if (sortKey.value === k) asc.value = !asc.value
  else { sortKey.value = k; asc.value = true }
}
</script>

<template>
  <section id="nummers" class="mx-auto grid max-w-310 gap-4 px-[clamp(20px,6vw,72px)] pt-16 pb-6">
    <h2>Alle {{ s.total }} nummers</h2>
    <div class="flex flex-wrap gap-2.5">
      <input v-model="q" type="search" placeholder="Zoek op titel of artiest" aria-label="Zoeken" :class="field" class="flex-[1_1_240px]" />
      <select v-model="who" aria-label="Toegevoegd door" :class="field" class="chevron pr-11">
        <option value="">Iedereen</option>
        <option v-for="p in s.profiles" :key="p.name" :value="p.name">{{ p.label }} ({{ p.count }})</option>
      </select>
      <select v-model="genre" aria-label="Genre" :class="field" class="chevron pr-11">
        <option value="">Alle genres</option>
        <option v-for="[g, n] in s.genres" :key="g" :value="g">{{ g }} ({{ n }})</option>
      </select>
    </div>
    <p class="text-[15px] font-semibold opacity-85">{{ rows.length }} nummers</p>
    <div class="overflow-x-auto">
      <table class="w-full border-collapse text-[15px] [&_td]:border-b [&_td]:border-field [&_td]:px-2 [&_td]:py-[9px] [&_td]:align-top">
        <thead>
          <tr>
            <th
              v-for="[k, l] in cols" :key="k" class="border-b border-line text-start" :class="narrowHidden(k)"
              :aria-sort="sortKey === k ? (asc ? 'ascending' : 'descending') : 'none'"
            >
              <button
                class="min-h-11 cursor-pointer px-2 py-2.5 text-[13px] font-semibold text-muted focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-green"
                @click="sortBy(k)"
              >{{ l }}<span v-if="sortKey === k">{{ asc ? ' ↑' : ' ↓' }}</span></button>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="t in rows" :key="t.pos" class="hover:bg-row">
            <td class="text-muted tabular-nums">{{ t.pos }}</td>
            <td>
              <a :href="`https://open.spotify.com/track/${t.id}`" target="_blank" class="font-bold hover:text-green hover:underline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-green">{{ t.title }}</a>
              <span v-if="t.explicit" class="ms-1.5 inline-block rounded-[2px] bg-muted px-1 align-[2px] text-[10px] font-extrabold text-dark" title="Explicit">E</span>
              <small class="block text-[13px] text-muted">{{ t.artists.join(', ') }}</small>
            </td>
            <td :class="narrowHidden('genre')">{{ t.genre }}</td>
            <td>
              <i class="me-[7px] inline-block size-[9px] rounded-full" :style="{ background: contributors[t.addedBy]?.color }" />{{ label(t.addedBy) }}
            </td>
            <td class="whitespace-nowrap" :class="narrowHidden('addedAt')">{{ t.approxDate ? '± ' : '' }}{{ fmtDate(t.addedAt) }}</td>
            <td class="text-muted tabular-nums">{{ fmtDuration(t.duration) }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
