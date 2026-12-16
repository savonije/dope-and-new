<script setup>
const { items } = defineProps({ items: Array })
const max = Math.max(...items.map(([, n]) => n))
</script>

<template>
  <div class="grid w-full gap-1.5 xs:gap-[9px]">
    <div
      v-for="([label, n], i) in items" :key="label"
      class="grid grid-cols-[minmax(0,44%)_minmax(0,1fr)_1.8em] items-center gap-2 text-[13px] leading-[1.2] font-semibold xs:grid-cols-[minmax(0,13em)_minmax(0,1fr)_2.4em] xs:gap-2.5 xs:text-[15px] xs:leading-[1.45]"
    >
      <span>{{ label }}</span>
      <!-- Groeit elke keer dat de kaart in beeld komt (in-view), de balken na elkaar. -->
      <b
        class="block h-3 origin-left scale-x-0 rounded bg-current xs:h-[26px] in-view:scale-x-100 in-view:transition-transform in-view:duration-900 in-view:ease-snappy"
        :style="{ width: (n / max) * 100 + '%', transitionDelay: `${150 + i * 70}ms` }"
      />
      <span class="text-end font-extrabold">{{ n }}</span>
    </div>
  </div>
</template>
