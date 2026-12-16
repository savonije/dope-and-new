import allTracks from './data/tracks.json'
import playlist from './data/playlist.json'
import contributors from './data/contributors.json'

// Alleen wat in het playlist-jaar is toegevoegd telt mee; de start in december 2025 valt erbuiten.
const tracks = allTracks.filter((t) => t.addedAt.startsWith(String(playlist.year)))

const MONTHS = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec']
const MONTHS_LONG = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december']
const WEEKDAYS = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag']

const countBy = (items, key) => {
  const map = new Map()
  for (const item of items) {
    const keys = [].concat(key(item))
    for (const k of keys) map.set(k, (map.get(k) || 0) + 1)
  }
  return [...map.entries()].sort((a, b) => b[1] - a[1])
}

// Afbeeldingen staan in src/assets/img, zodat Vite ze een hash in de naam geeft: een vervangen foto
// krijgt een nieuwe URL en is meteen zichtbaar. Data verwijst met alleen de bestandsnaam.
const images = import.meta.glob('./assets/img/*', { eager: true, import: 'default' })
export const imgUrl = (name) => images[`./assets/img/${name}`]

export const fmtDuration = (sec) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`

export function buildStats() {
  const total = tracks.length
  const totalSec = tracks.reduce((s, t) => s + t.duration, 0)
  const artists = countBy(tracks, (t) => t.artists)
  const genres = countBy(tracks, (t) => t.genre)
  const people = countBy(tracks, (t) => t.addedBy)

  const monthMap = new Map()
  for (const t of tracks) {
    const key = t.addedAt.slice(0, 7)
    monthMap.set(key, (monthMap.get(key) || 0) + 1)
  }
  const months = [...monthMap.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, count]) => {
      const [y, m] = key.split('-').map(Number)
      const label = MONTHS[m - 1] + (y !== playlist.year ? ` '${String(y).slice(2)}` : '')
      return { key, label, count }
    })

  const days = countBy(tracks.filter((t) => !t.approxDate), (t) => t.addedAt)
  const longest = tracks.reduce((a, b) => (b.duration > a.duration ? b : a))
  const shortest = tracks.reduce((a, b) => (b.duration < a.duration ? b : a))

  // Artiest -> wie er een nummer van toevoegde, voor "alleen dankzij jou".
  const addersByArtist = new Map()
  for (const t of tracks) for (const a of t.artists) {
    if (!addersByArtist.has(a)) addersByArtist.set(a, new Set())
    addersByArtist.get(a).add(t.addedBy)
  }

  const profiles = people.map(([name, count]) => {
    const mine = tracks.filter((t) => t.addedBy === name)
    const [topMonth, topMonthCount] = countBy(mine, (t) => t.addedAt.slice(0, 7))[0]
    const exact = mine.filter((t) => !t.approxDate)
    const meta = contributors[name] || { label: name, persona: '', color: '#ffffff' }
    return {
      name,
      ...meta,
      count,
      share: count / total,
      minutes: Math.round(mine.reduce((s, t) => s + t.duration, 0) / 60),
      explicit: mine.filter((t) => t.explicit).length,
      topArtists: countBy(mine, (t) => t.artists).slice(0, 3),
      rank: people.filter(([, n]) => n > count).length + 1, // gelijke aantallen delen een plek
      genres: countBy(mine, (t) => t.genre).slice(0, 4),
      first: mine.reduce((a, b) => (b.addedAt < a.addedAt ? b : a)),
      topMonth: {
        label: MONTHS_LONG[+topMonth.slice(5) - 1] + (+topMonth.slice(0, 4) !== playlist.year ? ` ${topMonth.slice(0, 4)}` : ''),
        count: topMonthCount,
      },
      // Pas bij 5+ exacte datums zegt een favoriete weekdag iets.
      weekday: exact.length >= 5 ? WEEKDAYS[countBy(exact, (t) => new Date(`${t.addedAt}T12:00`).getDay())[0][0]] : null,
      exclusives: [...addersByArtist].filter(([, who]) => who.size === 1 && who.has(name)).length,
    }
  })

  return {
    playlist,
    tracks,
    total,
    totalSec,
    avgSec: Math.round(totalSec / total),
    under3: tracks.filter((t) => t.duration < 180).length,
    artists,
    uniqueArtists: artists.length,
    oneTimers: artists.filter(([, n]) => n === 1).length,
    genres,
    people,
    profiles,
    months,
    peakMonth: months.reduce((a, b) => (b.count > a.count ? b : a)),
    busiestDay: days[0],
    longest,
    shortest,
    collabs: tracks.filter((t) => t.artists.length > 1).length,
    explicit: tracks.filter((t) => t.explicit).length,
  }
}

export const fmtDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d} ${MONTHS[m - 1]} ${y}`
}
