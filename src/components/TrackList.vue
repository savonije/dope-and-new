<script setup>
import { ref, computed } from 'vue'
import { fmtDuration, fmtDate } from '../stats'
import contributors from '../data/contributors.json'

const props = defineProps({ s: Object })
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

const rows = computed(() => {
  const needle = q.value.trim().toLowerCase()
  const list = props.s.tracks.filter(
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
  <section id="nummers" class="list">
    <h2>Alle {{ s.total }} nummers</h2>
    <div class="filters">
      <input v-model="q" type="search" placeholder="Zoek op titel of artiest" aria-label="Zoeken" />
      <select v-model="who" aria-label="Toegevoegd door">
        <option value="">Iedereen</option>
        <option v-for="p in s.profiles" :key="p.name" :value="p.name">{{ p.label }} ({{ p.count }})</option>
      </select>
      <select v-model="genre" aria-label="Genre">
        <option value="">Alle genres</option>
        <option v-for="[g, n] in s.genres" :key="g" :value="g">{{ g }} ({{ n }})</option>
      </select>
    </div>
    <p class="k">{{ rows.length }} nummers</p>
    <div class="scroll">
      <table>
        <thead>
          <tr>
            <th v-for="[k, l] in cols" :key="k" :aria-sort="sortKey === k ? (asc ? 'ascending' : 'descending') : 'none'">
              <button @click="sortBy(k)">{{ l }}<span v-if="sortKey === k">{{ asc ? ' ↑' : ' ↓' }}</span></button>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="t in rows" :key="t.pos">
            <td class="num">{{ t.pos }}</td>
            <td>
              <b>{{ t.title }}</b><span v-if="t.explicit" class="e" title="Explicit">E</span>
              <small>{{ t.artists.join(', ') }}</small>
            </td>
            <td>{{ t.genre }}</td>
            <td>
              <i class="dot" :style="{ background: contributors[t.addedBy]?.color }" />{{ label(t.addedBy) }}
            </td>
            <td class="nowrap">{{ t.approxDate ? '± ' : '' }}{{ fmtDate(t.addedAt) }}</td>
            <td class="num">{{ fmtDuration(t.duration) }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped>
.list { padding: 64px clamp(20px, 6vw, 72px) 24px; max-width: 1240px; margin: 0 auto; display: grid; gap: 16px; }
.filters { display: flex; flex-wrap: wrap; gap: 10px; }
input, select {
  font: 16px Archivo, sans-serif; color: #fff; background: #242424; border: 1px solid #3a3a3a;
  border-radius: 99px; padding: 11px 16px; min-height: 44px;
}
input { flex: 1 1 240px; }
input:focus-visible, select:focus-visible, th button:focus-visible { outline: 3px solid var(--green); outline-offset: 2px; }
.scroll { overflow-x: auto; }
table { width: 100%; border-collapse: collapse; font-size: 15px; }
th { text-align: start; border-bottom: 1px solid #3a3a3a; }
th button { background: none; border: 0; color: #b3b3b3; font: 600 13px Archivo, sans-serif; padding: 10px 8px; cursor: pointer; min-height: 44px; }
td { padding: 9px 8px; border-bottom: 1px solid #242424; vertical-align: top; }
tbody tr:hover { background: #1c1c1c; }
td small { display: block; color: #b3b3b3; font-size: 13px; }
.num { font-variant-numeric: tabular-nums; color: #b3b3b3; }
.nowrap { white-space: nowrap; }
.e { display: inline-block; margin-inline-start: 6px; font-size: 10px; font-weight: 800; background: #b3b3b3; color: #121212; border-radius: 2px; padding: 0 4px; vertical-align: 2px; }
.dot { display: inline-block; width: 9px; height: 9px; border-radius: 50%; margin-inline-end: 7px; }
@media (max-width: 640px) {
  thead th:nth-child(3), tbody td:nth-child(3), thead th:nth-child(5), tbody td:nth-child(5) { display: none; }
}
</style>
