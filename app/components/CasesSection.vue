<script setup lang="ts">
const { content } = useSite()
</script>

<template>
  <section id="cases" class="section section--cases">
    <div class="container">
      <div class="section-head reveal">
        <span class="section-label">{{ content.cases.label }}</span>
        <div class="section-head__main">
          <h2 class="section-title">{{ content.cases.title }}</h2>
          <p class="section-lead">{{ content.cases.lead }}</p>
        </div>
      </div>

      <div class="cases__grid">
        <article
          v-for="(item, i) in content.cases.items"
          :key="item.number"
          class="case-card reveal"
          :class="`case-card--${item.visual}`"
          :style="`--d: ${(i % 2) * 0.08}s`"
        >
          <div class="case-card__visual">
            <CaseVisual :variant="item.visual" />
            <span class="case-card__num" aria-hidden="true">{{ item.number }}</span>
          </div>

          <div class="case-card__content">
            <span class="case-card__tag">{{ item.tag }}</span>
            <h3 class="case-card__title">{{ item.title }}</h3>
            <p class="case-card__desc">{{ item.description }}</p>

            <dl class="case-card__metrics">
              <div v-for="metric in item.metrics" :key="metric.label" class="case-card__metric">
                <dt>{{ metric.label }}</dt>
                <dd>{{ metric.value }}</dd>
              </div>
            </dl>

            <ul class="case-card__tags" :aria-label="item.title">
              <li v-for="tag in item.tags" :key="tag" class="tag tag--sm">{{ tag }}</li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
