<script setup lang="ts">
const { content, cvHref } = useSite()

const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

async function copyEmail() {
  const email = content.value.contact.email
  try {
    await navigator.clipboard.writeText(email)
  } catch {
    const area = document.createElement('textarea')
    area.value = email
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    try {
      document.execCommand('copy')
    } catch {
      // ignore
    }
    document.body.removeChild(area)
  }
  copied.value = true
  if (timer) clearTimeout(timer)
  timer = setTimeout(() => (copied.value = false), 2200)
}

onBeforeUnmount(() => {
  if (timer) clearTimeout(timer)
})
</script>

<template>
  <section id="contact" class="section section--contact">
    <div class="container">
      <div class="contact-card reveal">
        <span class="contact-card__glow contact-card__glow--one" aria-hidden="true" />
        <span class="contact-card__glow contact-card__glow--two" aria-hidden="true" />

        <div class="contact__main">
          <span class="contact__label">{{ content.contact.label }}</span>
          <h2 class="contact__title">{{ content.contact.title }}</h2>
          <p class="contact__lead">{{ content.contact.lead }}</p>

          <div class="contact__email-row">
            <a :href="`mailto:${content.contact.email}`" class="contact__email">
              {{ content.contact.email }}
            </a>
            <button
              type="button"
              class="copy-btn"
              :class="{ 'is-copied': copied }"
              :aria-label="content.actions.copy"
              @click="copyEmail"
            >
              <UiIcon :name="copied ? 'check' : 'copy'" :size="16" />
              <span>{{ copied ? content.actions.copied : content.actions.copy }}</span>
            </button>
          </div>

          <div class="contact__actions">
            <a
              href="https://t.me/skobec"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn--primary btn--lg"
            >
              <UiIcon name="telegram" :size="18" />
              {{ content.contact.primaryCta }}
              <UiIcon name="arrowUpRight" :size="17" />
            </a>
            <a :href="cvHref" download class="btn btn--outline-light btn--lg">
              <UiIcon name="download" :size="18" />
              {{ content.contact.secondaryCta }}
            </a>
          </div>

          <div class="contact__avail">
            <span class="status-pill__dot" aria-hidden="true" />
            {{ content.contact.availability }}
          </div>
        </div>

        <div class="contact__links">
          <a
            v-for="link in content.contact.links"
            :key="link.kind"
            :href="link.href"
            class="contact-link"
            :target="link.kind === 'mail' ? undefined : '_blank'"
            :rel="link.kind === 'mail' ? undefined : 'noopener noreferrer'"
          >
            <span class="contact-link__icon">
              <UiIcon :name="link.kind" :size="19" />
            </span>
            <span class="contact-link__body">
              <small>{{ link.label }}</small>
              <strong>{{ link.value }}</strong>
            </span>
            <UiIcon name="arrowUpRight" :size="16" class="contact-link__arrow" />
          </a>
          <p class="contact__note">{{ content.contact.note }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
