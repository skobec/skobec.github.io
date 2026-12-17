<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    value: number
    prefix?: string
    suffix?: string
    duration?: number
  }>(),
  { prefix: '', suffix: '', duration: 1500 },
)

const el = ref<HTMLElement | null>(null)
const display = ref(props.value)
let raf = 0
let started = false

function run() {
  if (started) return
  started = true
  const reduce =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce) {
    display.value = props.value
    return
  }
  const start = performance.now()
  const tick = (now: number) => {
    const p = Math.min((now - start) / props.duration, 1)
    const eased = 1 - Math.pow(1 - p, 4)
    display.value = Math.round(props.value * eased)
    if (p < 1) raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)
}

onMounted(() => {
  if (!el.value) return
  const io = new IntersectionObserver(
    (entries) => {
      if (entries[0]?.isIntersecting) {
        run()
        io.disconnect()
      }
    },
    { threshold: 0.4 },
  )
  io.observe(el.value)
  onBeforeUnmount(() => {
    io.disconnect()
    cancelAnimationFrame(raf)
  })
})
</script>

<template>
  <span ref="el" class="counter">
    <span v-if="prefix" class="counter__affix">{{ prefix }}</span>
    <span class="counter__value">{{ display }}</span>
    <span v-if="suffix" class="counter__affix" :class="{ 'counter__affix--long': suffix.length > 2 }">
      {{ suffix }}
    </span>
  </span>
</template>
