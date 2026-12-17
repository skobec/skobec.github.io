<script setup lang="ts">
const { content, cvHref } = useSite()
const visualEl = ref<HTMLElement | null>(null)

function onMove(e: PointerEvent) {
  if (e.pointerType !== 'mouse' || !visualEl.value) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const rect = visualEl.value.getBoundingClientRect()
  const x = (e.clientX - rect.left) / rect.width - 0.5
  const y = (e.clientY - rect.top) / rect.height - 0.5
  visualEl.value.style.setProperty('--ry', `${(x * 9).toFixed(2)}deg`)
  visualEl.value.style.setProperty('--rx', `${(-y * 7).toFixed(2)}deg`)
}

function onLeave() {
  if (!visualEl.value) return
  visualEl.value.style.setProperty('--ry', '0deg')
  visualEl.value.style.setProperty('--rx', '0deg')
}
</script>

<template>
  <section id="top" class="hero">
    <div class="hero__bg" aria-hidden="true">
      <span class="hero__blob hero__blob--one" />
      <span class="hero__blob hero__blob--two" />
      <span class="hero__grid-lines" />
    </div>

    <div class="container hero__grid">
      <div class="hero__content">
        <div class="status-pill reveal">
          <span class="status-pill__dot" aria-hidden="true" />
          {{ content.hero.status }}
        </div>

        <p class="hero__eyebrow reveal" style="--d: 0.05s">
          {{ content.hero.eyebrow }}
        </p>

        <h1 class="hero__title reveal" style="--d: 0.1s">
          <span class="hero__title-line">{{ content.hero.firstName }}</span>
          <span class="hero__title-line hero__title-accent">{{ content.hero.lastName }}</span>
        </h1>

        <div class="hero__role reveal" style="--d: 0.16s">
          <span class="hero__rule" aria-hidden="true" />
          {{ content.hero.role }}
        </div>

        <p class="hero__lead reveal" style="--d: 0.22s">
          {{ content.hero.lead }}
        </p>

        <div class="hero__actions reveal" style="--d: 0.28s">
          <a href="#contact" class="btn btn--primary btn--lg">
            {{ content.hero.primaryCta }}
            <UiIcon name="arrowRight" :size="18" />
          </a>
          <a :href="cvHref" download class="btn btn--ghost btn--lg">
            <UiIcon name="download" :size="18" />
            {{ content.hero.secondaryCta }}
          </a>
        </div>

        <div class="hero__meta reveal" style="--d: 0.34s">
          <span class="hero__meta-item">
            <UiIcon name="mapPin" :size="16" />
            {{ content.hero.location }}
          </span>
          <span class="hero__meta-text">{{ content.hero.note }}</span>
        </div>
      </div>

      <div
        ref="visualEl"
        class="hero__visual reveal"
        style="--d: 0.14s"
        @pointermove="onMove"
        @pointerleave="onLeave"
      >
        <div class="hero__visual-inner">
          <div class="hero__portrait">
            <img
              src="/images/portrait.jpg"
              :alt="content.hero.portraitAlt"
              width="1024"
              height="950"
              loading="eager"
              fetchpriority="high"
            />
            <span class="hero__portrait-shade" aria-hidden="true" />
            <div class="hero__badge">
              <UiIcon name="spark" :size="15" />
              {{ content.hero.portraitBadge }}
            </div>
            <div class="hero__caption" aria-hidden="true">
              {{ content.hero.portraitCaption }}
            </div>
          </div>

          <div class="hero__avatar">
            <img
              src="/images/avatar.jpg"
              :alt="content.hero.avatarAlt"
              width="640"
              height="640"
              loading="eager"
            />
          </div>

          <div class="hero__float" aria-hidden="true">
            <span class="hero__float-dot" />
            Vue · Nuxt · TypeScript
          </div>

          <UiIcon name="spark" :size="26" class="hero__spark hero__spark--one" />
          <UiIcon name="spark" :size="18" class="hero__spark hero__spark--two" />
        </div>
      </div>
    </div>

    <div class="container hero__bottom">
      <a href="#about" class="hero__scroll">
        <span class="hero__scroll-line" aria-hidden="true" />
        {{ content.actions.scroll }}
      </a>
    </div>
  </section>
</template>
