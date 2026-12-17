<script setup lang="ts">
const { locale } = useSite()
</script>

<template>
  <div class="app-shell">
    <a class="skip-link" href="#main">
      {{ locale === 'en' ? 'Skip to content' : 'Перейти к содержимому' }}
    </a>
    <div class="site-noise" aria-hidden="true" />
    <NuxtPage />
  </div>
</template>
