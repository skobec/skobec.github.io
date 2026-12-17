<script setup lang="ts">
const { content } = useSite()
</script>

<template>
  <section id="about" class="section section--about">
    <div class="container">
      <div class="section-head reveal">
        <span class="section-label">{{ content.about.label }}</span>
        <div class="section-head__main">
          <h2 class="section-title">{{ content.about.title }}</h2>
          <p class="about__statement reveal" style="--d: 0.08s">
            {{ content.about.statement }}
            <span class="gradient-text">{{ content.about.statementAccent }}</span>
          </p>
        </div>
      </div>

      <div class="about__grid">
        <div class="about__text reveal">
          <p v-for="(paragraph, i) in content.about.text" :key="i" class="about__paragraph">
            {{ paragraph }}
          </p>

          <blockquote class="about__quote">
            <UiIcon name="spark" :size="20" class="about__quote-icon" />
            <p>{{ content.about.quote }}</p>
          </blockquote>
        </div>

        <div class="about__side">
          <div class="about__values">
            <article
              v-for="(value, i) in content.about.values"
              :key="value.title"
              class="value-card reveal"
              :style="`--d: ${i * 0.08}s`"
            >
              <span class="value-card__num">0{{ i + 1 }}</span>
              <div>
                <h3 class="value-card__title">{{ value.title }}</h3>
                <p class="value-card__text">{{ value.text }}</p>
              </div>
            </article>
          </div>

          <dl class="about__facts reveal" style="--d: 0.1s">
            <div v-for="fact in content.about.facts" :key="fact.label" class="about__fact">
              <dt>{{ fact.label }}</dt>
              <dd>{{ fact.value }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  </section>
</template>
