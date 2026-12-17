<script setup lang="ts">
const { content } = useSite()
const showEarly = ref(false)

const mainItems = computed(() => content.value.experience.items.filter((item) => !item.early))
const earlyItems = computed(() => content.value.experience.items.filter((item) => item.early))
</script>

<template>
  <section id="experience" class="section section--experience">
    <div class="container">
      <div class="section-head reveal">
        <span class="section-label">{{ content.experience.label }}</span>
        <div class="section-head__main">
          <h2 class="section-title">{{ content.experience.title }}</h2>
          <p class="section-lead">{{ content.experience.lead }}</p>
        </div>
      </div>

      <div class="timeline">
        <article
          v-for="(item, i) in mainItems"
          :key="item.company + item.period"
          class="timeline__item reveal"
          :style="`--d: ${Math.min(i, 3) * 0.05}s`"
        >
          <div class="timeline__aside">
            <span class="timeline__period">{{ item.period }}</span>
            <span class="timeline__location">
              <UiIcon name="mapPin" :size="14" />
              {{ item.location }}
            </span>
          </div>

          <div class="timeline__rail" aria-hidden="true">
            <span class="timeline__dot" />
          </div>

          <div class="timeline__body">
            <div class="timeline__head">
              <h3 class="timeline__company">{{ item.company }}</h3>
              <span class="timeline__role">{{ item.role }}</span>
            </div>
            <p v-if="item.summary" class="timeline__summary">{{ item.summary }}</p>
            <ul class="timeline__bullets">
              <li v-for="(bullet, bi) in item.bullets" :key="bi">{{ bullet }}</li>
            </ul>
            <ul class="timeline__tags" :aria-label="item.company">
              <li v-for="tag in item.tags" :key="tag" class="tag tag--sm">{{ tag }}</li>
            </ul>
          </div>
        </article>
      </div>

      <div class="experience__more reveal">
        <button
          type="button"
          class="btn btn--ghost experience__toggle"
          :aria-expanded="showEarly"
          aria-controls="early-timeline"
          @click="showEarly = !showEarly"
        >
          {{ showEarly ? content.experience.lessLabel : content.experience.moreLabel }}
          <UiIcon name="arrowRight" :size="17" class="experience__toggle-icon" :class="{ 'is-open': showEarly }" />
        </button>
      </div>

      <div v-show="showEarly" id="early-timeline" class="timeline timeline--early">
        <article
          v-for="(item, i) in earlyItems"
          :key="item.company + item.period"
          class="timeline__item"
          :style="`--d: ${i * 0.06}s`"
        >
          <div class="timeline__aside">
            <span class="timeline__period">{{ item.period }}</span>
            <span class="timeline__location">
              <UiIcon name="mapPin" :size="14" />
              {{ item.location }}
            </span>
          </div>

          <div class="timeline__rail" aria-hidden="true">
            <span class="timeline__dot" />
          </div>

          <div class="timeline__body">
            <div class="timeline__head">
              <h3 class="timeline__company">{{ item.company }}</h3>
              <span class="timeline__role">{{ item.role }}</span>
            </div>
            <p v-if="item.summary" class="timeline__summary">{{ item.summary }}</p>
            <ul class="timeline__bullets">
              <li v-for="(bullet, bi) in item.bullets" :key="bi">{{ bullet }}</li>
            </ul>
            <ul class="timeline__tags" :aria-label="item.company">
              <li v-for="tag in item.tags" :key="tag" class="tag tag--sm">{{ tag }}</li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
