<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

// Vuurwerk op een canvas zodra de kaart voor 60% in beeld is. De animatie draait alleen tijdens de show en stopt
// zodra de laatste vonk uit is. Bij opnieuw in beeld komen start een nieuwe show.
const colors = ['#fff', '#ffd23f', '#f573a0', '#ff6437', '#2d46b9']
const pick = () => colors[(Math.random() * colors.length) | 0]

const canvas = ref(null)
let ctx, io, ro
let w = 0, h = 0, raf = 0, last = 0
let queue = [], rockets = [], sparks = []

const resize = () => {
  const dpr = Math.min(devicePixelRatio, 2)
  w = canvas.value.clientWidth
  h = canvas.value.clientHeight
  canvas.value.width = w * dpr
  canvas.value.height = h * dpr
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
}

// Raket remt af door de zwaartekracht en ontploft op zijn hoogste punt (vy = 0) op hoogte ty.
const G = 1.4 // in kaarthoogtes per s²
const launch = () => {
  const ty = h * (0.12 + Math.random() * 0.3)
  rockets.push({
    x: w * (0.15 + Math.random() * 0.7), y: h,
    vx: (Math.random() - 0.5) * w * 0.05, vy: -Math.sqrt(2 * G * h * (h - ty)),
    c: pick(),
  })
}

const burst = ({ x, y, c }) => {
  const u = Math.min(w, h)
  const n = 50 + ((Math.random() * 40) | 0)
  const c2 = Math.random() < 0.35 ? pick() : c
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + Math.random() * 0.2
    const sp = u * (0.35 + Math.random() * 0.25)
    sparks.push({
      x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
      life: 1, decay: 1 / (1.1 + Math.random() * 0.7),
      c: i % 2 ? c2 : c, flicker: Math.random() < 0.3,
    })
  }
}

const line = (x, y, dx, dy, c, alpha) => {
  ctx.globalAlpha = alpha
  ctx.strokeStyle = c
  ctx.beginPath()
  ctx.moveTo(x - dx, y - dy)
  ctx.lineTo(x, y)
  ctx.stroke()
}

const frame = (t) => {
  const dt = Math.min((t - last) / 1000, 0.05)
  last = t
  while (queue.length && queue[0] <= t) { queue.shift(); launch() }

  ctx.clearRect(0, 0, w, h)
  ctx.lineCap = 'round'
  ctx.lineWidth = 2

  let j = 0
  for (const r of rockets) {
    r.vy += G * h * dt
    r.x += r.vx * dt
    r.y += r.vy * dt
    if (r.vy >= 0) burst(r)
    else { line(r.x, r.y, r.vx * 0.08, r.vy * 0.08, r.c, 1); rockets[j++] = r }
  }
  rockets.length = j

  // Luchtweerstand als exponentieel verval, zodat de snelheid niet van de framerate afhangt (60 vs 120 Hz).
  const drag = Math.exp(-1.5 * dt)
  const g = Math.min(w, h) * 0.3
  j = 0
  for (const p of sparks) {
    p.vx *= drag
    p.vy = p.vy * drag + g * dt
    p.x += p.vx * dt
    p.y += p.vy * dt
    p.life -= p.decay * dt
    if (p.life <= 0) continue
    if (!(p.flicker && p.life < 0.5 && Math.random() < 0.5)) {
      line(p.x, p.y, p.vx * 0.05, p.vy * 0.05, p.c, Math.min(1, p.life * 1.5))
    }
    sparks[j++] = p
  }
  sparks.length = j

  raf = queue.length || rockets.length || sparks.length ? requestAnimationFrame(frame) : 0
}

const start = () => {
  const now = performance.now() + 300
  queue = Array.from({ length: 7 }, (_, i) => now + i * 480 + Math.random() * 200)
  queue.push(now + 3700, now + 3750, now + 3800) // finale: drie tegelijk
  if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame) }
}

const stop = () => {
  cancelAnimationFrame(raf)
  raf = 0
  queue = []
  rockets = []
  sparks = []
  ctx.clearRect(0, 0, w, h)
}

onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  ctx = canvas.value.getContext('2d')
  resize()
  ro = new ResizeObserver(resize)
  ro.observe(canvas.value)
  io = new IntersectionObserver(([e]) => (e.intersectionRatio >= 0.6 ? start() : stop()), { threshold: 0.6 })
  io.observe(canvas.value)
})
onBeforeUnmount(() => { io?.disconnect(); ro?.disconnect(); cancelAnimationFrame(raf) })
</script>

<template>
  <canvas ref="canvas" class="absolute inset-0 size-full" />
</template>
