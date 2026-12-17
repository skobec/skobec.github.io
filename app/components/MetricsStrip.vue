<script setup lang="ts">
const { content } = useSite()
</script>

<template>
  <section class="metrics" aria-label="Key metrics">
    <div class="container">
      <div class="metrics__grid">
        <div
          v-for="(item, i) in content.metrics"
          :key="item.label"
          class="metric reveal"
          :style="`--d: ${i * 0.07}s`"
        >
          <div class="metric__value">
            <UiCounter :value="item.value" :prefix="item.prefix" :suffix="item.suffix" />
          </div>
          <div class="metric__label">{{ item.label }}</div>
          <div class="metric__note">{{ item.note }}</div>
        </div>
      </div>
    </div>
  </section>
</template>
