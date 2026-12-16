import tracks from './data/tracks.json'
import playlist from './data/playlist.json'
import contributors from './data/contributors.json'

const MONTHS = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec']

const countBy = (items, key) => {
  const map = new Map()
  for (const item of items) {
    const keys = [].concat(key(item))
    for (const k of keys) map.set(k, (map.get(k) || 0) + 1)
  }
  return [...map.entries()].sort((a, b) => b[1] - a[1])
}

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

  const profiles = people.map(([name, count]) => {
    const mine = tracks.filter((t) => t.addedBy === name)
    const meta = contributors[name] || { label: name, persona: '', color: '#ffffff' }
    return {
      name,
      ...meta,
      count,
      share: count / total,
      minutes: Math.round(mine.reduce((s, t) => s + t.duration, 0) / 60),
      explicit: mine.filter((t) => t.explicit).length,
      topGenres: countBy(mine, (t) => t.genre).slice(0, 2),
      topArtists: countBy(mine, (t) => t.artists).slice(0, 3),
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
