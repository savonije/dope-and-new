<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const deck = ref(null)
const current = ref(0)
const count = ref(0)
const ink = ref('')
const nudge = ref(false)
const dragging = ref(false)
let observer
let drag = null
let nudgeTimer

const arrow = 'pointer-events-auto size-12 cursor-pointer rounded-full bg-black/80 text-xl font-extrabold text-white disabled:cursor-default disabled:opacity-35 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white'

const slides = () => [...deck.value.children]
const go = (i) => {
  const list = slides()
  const target = list[Math.max(0, Math.min(list.length - 1, i))]
  target?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' })
}

const onPointerDown = (e) => {
  if (e.pointerType !== 'mouse' || e.button !== 0) return
  e.preventDefault()
  drag = { id: e.pointerId, x: e.clientX, left: deck.value.scrollLeft, from: current.value, moved: false }
}
const onPointerMove = (e) => {
  if (!drag) return
  const dx = e.clientX - drag.x
  if (!drag.moved) {
    if (Math.abs(dx) < 6) return
    drag.moved = true
    dragging.value = true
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
      const on = e.intersectionRatio >= 0.6
      e.target.classList.toggle('in', on)
      if (on) { current.value = list.indexOf(e.target); ink.value = getComputedStyle(e.target).color }
    }),
    { root: deck.value, threshold: 0.6 },
  )
  list.forEach((s) => observer.observe(s))
  addEventListener('keydown', onKey)
  nudgeTimer = setTimeout(() => { nudge.value = current.value === 0 }, 5000)
})
onBeforeUnmount(() => { observer?.disconnect(); clearTimeout(nudgeTimer); removeEventListener('keydown', onKey) })
</script>

<template>
  <div class="relative">
    <main
      ref="deck"
      class="flex h-[min(100svh,820px)] overflow-x-auto [scrollbar-width:none] *:shrink-0 *:basis-full *:snap-start [&::-webkit-scrollbar]:hidden"
      :class="[
        dragging ? 'cursor-grabbing snap-none' : 'snap-x snap-mandatory pointer-fine:cursor-grab',
        { '*:animate-peek': nudge },
      ]"
      @animationend="nudge = false"
      @pointerdown="onPointerDown" @pointermove="onPointerMove" @pointerup="onPointerUp" @pointercancel="onPointerUp"
    ><slot /></main>
    <p class="pointer-events-none absolute top-3.5 right-[clamp(16px,4vw,40px)] rounded-full bg-black/80 px-3 py-1 text-[14px] font-extrabold text-white tabular-nums">
      {{ current + 1 }}/{{ count }}
    </p>
    <nav :style="{ color: ink }" class="pointer-events-none absolute inset-x-0 bottom-0 flex items-center gap-2.5 px-[clamp(16px,4vw,40px)] py-3.5">
      <button :class="arrow" aria-label="Vorige" :disabled="current === 0" @click="go(current - 1)">←</button>
      <div class="flex flex-1 justify-center gap-1.5">
        <button
          v-for="i in count" :key="i"
          class="pointer-events-auto grid h-5.5 max-w-11 flex-1 cursor-pointer place-items-center focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
          :aria-label="`Ga naar kaart ${i}`" @click="go(i - 1)"
        ><span class="h-[5px] w-full" :class="i - 1 <= current ? 'bg-current' : 'bg-current/33'" /></button>
      </div>
      <button :class="arrow" aria-label="Volgende" :disabled="current === count - 1" @click="go(current + 1)">→</button>
    </nav>
  </div>
</template>
