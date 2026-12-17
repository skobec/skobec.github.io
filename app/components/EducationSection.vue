<script setup lang="ts">
const { content } = useSite()
</script>

<template>
  <section id="education" class="section section--education">
    <div class="container">
      <div class="section-head reveal">
        <span class="section-label">{{ content.education.label }}</span>
        <div class="section-head__main">
          <h2 class="section-title">{{ content.education.title }}</h2>
          <p class="section-lead">{{ content.education.lead }}</p>
        </div>
      </div>

      <div class="edu__grid">
        <article class="edu-card reveal">
          <div class="edu-card__head">
            <span class="edu-card__icon"><UiIcon name="layers" :size="20" /></span>
            <h3 class="edu-card__title">{{ content.education.educationTitle }}</h3>
          </div>
          <div class="edu-card__list">
            <div v-for="item in content.education.education" :key="item.place" class="edu-item">
              <div class="edu-item__meta">
                <span class="edu-item__year">{{ item.year }}</span>
                <span class="edu-item__degree">{{ item.degree }}</span>
              </div>
              <h4 class="edu-item__place">{{ item.place }}</h4>
              <p class="edu-item__program">{{ item.program }}</p>
            </div>
          </div>
        </article>

        <article class="edu-card reveal" style="--d: 0.07s">
          <div class="edu-card__head">
            <span class="edu-card__icon"><UiIcon name="shield" :size="20" /></span>
            <h3 class="edu-card__title">{{ content.education.certsTitle }}</h3>
          </div>
          <div class="edu-card__certs">
            <div v-for="cert in content.education.certs" :key="cert.title" class="cert">
              <span class="cert__badge"><UiIcon name="check" :size="16" /></span>
              <div>
                <h4 class="cert__title">{{ cert.title }}</h4>
                <span class="cert__year">{{ cert.year }}</span>
              </div>
            </div>
          </div>
          <div class="edu-card__decor" aria-hidden="true">
            <span v-for="n in 14" :key="n" />
          </div>
        </article>

        <article class="edu-card reveal" style="--d: 0.14s">
          <div class="edu-card__head">
            <span class="edu-card__icon"><UiIcon name="globe" :size="20" /></span>
            <h3 class="edu-card__title">{{ content.education.languagesTitle }}</h3>
          </div>
          <div class="edu-card__langs">
            <div v-for="lang in content.education.languages" :key="lang.name" class="lang-row">
              <div class="lang-row__top">
                <span class="lang-row__name">{{ lang.name }}</span>
                <span class="lang-row__level">{{ lang.level }}</span>
              </div>
              <div
                class="lang-row__bar"
                role="progressbar"
                :aria-label="lang.name"
                aria-valuemin="0"
                aria-valuemax="100"
                :aria-valuenow="lang.value"
              >
                <span :style="`width: ${lang.value}%`" />
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
