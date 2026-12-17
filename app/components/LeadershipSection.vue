<script setup lang="ts">
const { content } = useSite()
</script>

<template>
  <section id="leadership" class="section section--leadership">
    <div class="container">
      <div class="section-head reveal">
        <span class="section-label">{{ content.leadership.label }}</span>
        <div class="section-head__main">
          <h2 class="section-title">{{ content.leadership.title }}</h2>
          <p class="section-lead">{{ content.leadership.lead }}</p>
        </div>
      </div>

      <div class="leadership reveal">
        <div class="leadership__quote">
          <UiIcon name="spark" :size="26" class="leadership__quote-icon" />
          <blockquote>{{ content.leadership.quote }}</blockquote>
          <div class="leadership__signature">
            <img
              src="/images/avatar.jpg"
              alt=""
              width="64"
              height="64"
              loading="lazy"
              aria-hidden="true"
            />
            <span>{{ content.leadership.signature }}</span>
          </div>
        </div>

        <div class="leadership__grid">
          <article
            v-for="item in content.leadership.items"
            :key="item.number"
            class="principle"
          >
            <span class="principle__num">{{ item.number }}</span>
            <h3 class="principle__title">{{ item.title }}</h3>
            <p class="principle__text">{{ item.text }}</p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
