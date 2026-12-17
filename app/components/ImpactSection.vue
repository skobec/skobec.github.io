<script setup lang="ts">
const { content } = useSite()
</script>

<template>
  <section id="impact" class="section section--impact">
    <div class="container">
      <div class="section-head reveal">
        <span class="section-label">{{ content.impact.label }}</span>
        <div class="section-head__main">
          <h2 class="section-title">{{ content.impact.title }}</h2>
          <p class="section-lead">{{ content.impact.lead }}</p>
        </div>
      </div>

      <div class="impact__grid">
        <article
          v-for="(item, i) in content.impact.items"
          :key="item.label"
          class="impact-card reveal"
          :style="`--d: ${(i % 3) * 0.07}s`"
        >
          <div class="impact-card__value">
            <UiCounter
              :value="item.value"
              :prefix="item.prefix"
              :suffix="item.suffix"
              :duration="1300"
            />
          </div>
          <div class="impact-card__body">
            <h3 class="impact-card__label">{{ item.label }}</h3>
            <p class="impact-card__note">{{ item.note }}</p>
          </div>
          <span class="impact-card__corner" aria-hidden="true">
            <UiIcon name="arrowUpRight" :size="16" />
          </span>
        </article>
      </div>
    </div>
  </section>
</template>
