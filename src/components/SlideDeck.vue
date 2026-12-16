<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const deck = ref(null)
const current = ref(0)
const count = ref(0)
const nudge = ref(false)
const dragging = ref(false)
let observer
let drag = null
let nudgeTimer

const slides = () => [...deck.value.children]
const go = (i) => {
  const list = slides()
  const target = list[Math.max(0, Math.min(list.length - 1, i))]
  target?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' })
}

// Slepen met de muis. Touch en trackpad scrollen het deck al zelf; een muis kan dat niet.
const onPointerDown = (e) => {
  if (e.pointerType !== 'mouse' || e.button !== 0) return
  e.preventDefault() // geen tekstselectie of het slepen van een foto; klikken op links blijft werken
  drag = { id: e.pointerId, x: e.clientX, left: deck.value.scrollLeft, from: current.value, moved: false }
}
const onPointerMove = (e) => {
  if (!drag) return
  const dx = e.clientX - drag.x
  if (!drag.moved) {
    if (Math.abs(dx) < 6) return // kleine beweging = gewone klik
    drag.moved = true
    dragging.value = true // snap uit, anders springt het deck tijdens het slepen terug
    deck.value.setPointerCapture(drag.id)
  }
  deck.value.scrollLeft = drag.left - dx
}
const onPointerUp = (e) => {
  if (!drag) return
  const { moved, from, x } = drag
  drag = null
  if (!moved) return
  const dx = e.clientX - x
  go(from + (dx < -60 ? 1 : dx > 60 ? -1 : 0))
  // Snap pas weer aan als de animatie klaar is (setTimeout voor browsers zonder scrollend).
  const done = () => { dragging.value = false }
  deck.value.addEventListener('scrollend', done, { once: true })
  setTimeout(done, 700)
}

const onKey = (e) => {
  if (e.target.closest?.('input, select, textarea')) return
  if (e.key === 'ArrowRight') go(current.value + 1)
  if (e.key === 'ArrowLeft') go(current.value - 1)
}

onMounted(() => {
  const list = slides()
  count.value = list.length
  observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      // isIntersecting is al true bij 1px zicht; de ratio zegt of de kaart echt in beeld is.
      const on = e.intersectionRatio >= 0.6
      e.target.classList.toggle('in', on)
      if (on) current.value = list.indexOf(e.target)
    }),
    { root: deck.value, threshold: 0.6 },
  )
  list.forEach((s) => observer.observe(s))
  addEventListener('keydown', onKey)
  // Nog steeds op de eerste kaart na 5 s: laat de volgende kaart even piepen als hint om te sliden.
  nudgeTimer = setTimeout(() => { nudge.value = current.value === 0 }, 5000)
})
onBeforeUnmount(() => { observer?.disconnect(); clearTimeout(nudgeTimer); removeEventListener('keydown', onKey) })
</script>

<template>
  <div class="wrap">
    <main
      ref="deck" class="deck" :class="{ nudge, dragging }"
      @animationend="nudge = false"
      @pointerdown="onPointerDown" @pointermove="onPointerMove" @pointerup="onPointerUp" @pointercancel="onPointerUp"
    ><slot /></main>
    <nav>
      <button aria-label="Vorige" :disabled="current === 0" @click="go(current - 1)">←</button>
      <div class="dots">
        <button v-for="i in count" :key="i" :class="{ on: i - 1 <= current }" :aria-label="`Ga naar kaart ${i}`" @click="go(i - 1)" />
      </div>
      <button aria-label="Volgende" :disabled="current === count - 1" @click="go(current + 1)">→</button>
    </nav>
  </div>
</template>

<style scoped>
.wrap { position: relative; }
.deck {
  display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none;
  height: min(100svh, 820px);
}
.deck::-webkit-scrollbar { display: none; }
@media (pointer: fine) { .deck { cursor: grab; } }
.deck.dragging { scroll-snap-type: none; cursor: grabbing; }
.deck > :deep(*) { flex: 0 0 100%; scroll-snap-align: start; }
.nudge > :deep(*) { animation: peek 1.6s cubic-bezier(0.3, 0, 0.2, 1); }
@keyframes peek {
  0%, 50%, 100% { transform: none; }
  25% { transform: translateX(-64px); }
  70% { transform: translateX(-24px); }
}
nav {
  position: absolute; left: 0; right: 0; bottom: 0; display: flex; align-items: center; gap: 10px;
  padding: 14px clamp(16px, 4vw, 40px); pointer-events: none;
}
nav > button {
  pointer-events: auto; width: 48px; height: 48px; border-radius: 50%; border: 0;
  background: #000c; color: #fff; font: 800 20px var(--font); cursor: pointer;
}
nav > button:disabled { opacity: 0.35; cursor: default; }
nav button:focus-visible { outline: 3px solid #fff; outline-offset: 2px; }
.dots { flex: 1; display: flex; gap: 6px; justify-content: center; }
.dots button {
  pointer-events: auto; height: 22px; flex: 1; max-width: 44px; border: 0; padding: 0; cursor: pointer;
  background: linear-gradient(#0005, #0005) center / 100% 5px no-repeat;
}
.dots button.on { background-image: linear-gradient(#000, #000); }
</style>
