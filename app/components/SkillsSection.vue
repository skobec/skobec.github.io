<script setup lang="ts">
const { content } = useSite()
const icons = ['layers', 'compass', 'shield', 'users']
</script>

<template>
  <section id="skills" class="section section--skills">
    <div class="container">
      <div class="section-head reveal">
        <span class="section-label">{{ content.skills.label }}</span>
        <div class="section-head__main">
          <h2 class="section-title">{{ content.skills.title }}</h2>
          <p class="section-lead">{{ content.skills.lead }}</p>
        </div>
      </div>

      <div class="skills__grid">
        <article
          v-for="(group, i) in content.skills.groups"
          :key="group.title"
          class="skill-card reveal"
          :style="`--d: ${(i % 2) * 0.08}s`"
        >
          <div class="skill-card__top">
            <span class="skill-card__icon">
              <UiIcon :name="icons[i] || 'spark'" :size="22" />
            </span>
            <span class="skill-card__num">{{ group.number }}</span>
          </div>
          <h3 class="skill-card__title">{{ group.title }}</h3>
          <p class="skill-card__text">{{ group.text }}</p>
          <ul class="skill-card__tags" :aria-label="group.title">
            <li v-for="tag in group.tags" :key="tag" class="tag">{{ tag }}</li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>
