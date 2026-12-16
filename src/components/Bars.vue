<script setup>
const { items } = defineProps({ items: Array })
const max = Math.max(...items.map(([, n]) => n))
</script>

<template>
  <div class="grid w-full gap-1.5 xs:gap-[9px]">
    <div
      v-for="([label, n, parts], i) in items" :key="label"
      class="grid grid-cols-[minmax(0,44%)_minmax(0,1fr)_1.8em] items-center gap-2 text-[13px] leading-[1.2] font-semibold xs:grid-cols-[minmax(0,13em)_minmax(0,1fr)_2.4em] xs:gap-2.5 xs:text-[15px] xs:leading-[1.45]"
    >
      <span>{{ label }}</span>
      <b
        class="flex h-3 origin-left scale-x-0 gap-px rounded xs:h-[26px] xs:gap-0.5 in-view:scale-x-100 in-view:transition-transform in-view:delay-(--d) in-view:duration-900 in-view:ease-snappy"
        :class="{ 'bg-current': !parts }"
        :style="{ width: (n / max) * 100 + '%', '--d': `${150 + i * 70}ms` }"
      ><i
        v-for="part in parts" :key="part.label" class="min-w-0 basis-0 rounded-[3px]"
        :style="{ flexGrow: part.n, background: part.color }" :title="`${part.label}: ${part.n}`"
      /></b>
      <span class="text-end font-extrabold">{{ n }}</span>
    </div>
  </div>
</template>
