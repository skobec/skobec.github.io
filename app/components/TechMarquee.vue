<script setup lang="ts">
const { content } = useSite()
</script>

<template>
  <section class="marquee" :aria-label="content.marquee.title">
    <div class="container marquee__head">
      <span class="marquee__title">{{ content.marquee.title }}</span>
    </div>
    <div class="marquee__viewport">
      <div class="marquee__track">
        <div v-for="group in 2" :key="group" class="marquee__group" :aria-hidden="group === 2 ? 'true' : undefined">
          <template v-for="item in content.marquee.items" :key="`${group}-${item}`">
            <span class="marquee__item">{{ item }}</span>
            <span class="marquee__sep" aria-hidden="true">✦</span>
          </template>
        </div>
      </div>
    </div>
  </section>
</template>
