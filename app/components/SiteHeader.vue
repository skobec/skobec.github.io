<script setup lang="ts">
const { content, locale, cvHref } = useSite()
const { theme, ready, toggle } = useTheme()
const route = useRoute()

const scrolled = ref(false)
const progress = ref(0)
const open = ref(false)

const sections = computed(() => [
  { id: 'about', label: content.value.nav.about },
  { id: 'impact', label: content.value.nav.impact },
  { id: 'skills', label: content.value.nav.skills },
  { id: 'experience', label: content.value.nav.experience },
  { id: 'cases', label: content.value.nav.cases },
])

function onScroll() {
  const y = window.scrollY
  scrolled.value = y > 24
  const max = document.documentElement.scrollHeight - window.innerHeight
  progress.value = max > 0 ? Math.min(y / max, 1) : 0
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') open.value = false
}

watch(open, (value) => {
  if (import.meta.client) document.body.classList.toggle('is-locked', value)
})

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  window.addEventListener('keydown', onKey)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  window.removeEventListener('keydown', onKey)
  if (import.meta.client) document.body.classList.remove('is-locked')
})

watch(
  () => route.fullPath,
  () => {
    open.value = false
  },
)
</script>

<template>
  <header class="header" :class="{ 'is-scrolled': scrolled }">
    <div class="header__progress" :style="{ transform: `scaleX(${progress})` }" aria-hidden="true" />
    <div class="container header__inner">
      <NuxtLink :to="locale === 'en' ? '/en/' : '/'" class="brand" :aria-label="`${content.hero.firstName} ${content.hero.lastName}`">
        <span class="brand__mark" aria-hidden="true">RS</span>
        <span class="brand__text">
          <strong>{{ content.hero.firstName }} {{ content.hero.lastName }}</strong>
          <small>Frontend Team Lead</small>
        </span>
      </NuxtLink>

      <nav class="nav" :aria-label="content.actions.menu">
        <a v-for="item in sections" :key="item.id" :href="`#${item.id}`" class="nav__link">
          {{ item.label }}
        </a>
      </nav>

      <div class="header__actions">
        <div class="lang" role="group" aria-label="Language">
          <NuxtLink
            :to="{ path: '/', hash: route.hash }"
            class="lang__item"
            :class="{ 'is-active': locale === 'ru' }"
            :aria-current="locale === 'ru' ? 'true' : undefined"
          >
            RU
          </NuxtLink>
          <NuxtLink
            :to="{ path: '/en/', hash: route.hash }"
            class="lang__item"
            :class="{ 'is-active': locale === 'en' }"
            :aria-current="locale === 'en' ? 'true' : undefined"
          >
            EN
          </NuxtLink>
        </div>

        <button
          type="button"
          class="icon-btn"
          :aria-label="content.actions.theme"
          :title="content.actions.theme"
          @click="toggle"
        >
          <UiIcon :name="ready && theme === 'light' ? 'sun' : 'moon'" :size="18" />
        </button>

        <a :href="cvHref" download class="btn btn--small btn--ghost header__cv">
          <UiIcon name="download" :size="16" />
          <span>{{ content.actions.cvShort }}</span>
        </a>

        <button
          type="button"
          class="icon-btn header__burger"
          :aria-label=" open ? content.actions.close : content.actions.menu"
          :aria-expanded="open"
          aria-controls="mobile-menu"
          @click="open = !open"
        >
          <UiIcon :name="open ? 'close' : 'menu'" :size="20" />
        </button>
      </div>
    </div>

    <Transition name="menu">
      <div v-if="open" id="mobile-menu" class="mobile-menu">
        <nav class="mobile-menu__nav" :aria-label="content.actions.menu">
          <a
            v-for="(item, i) in sections"
            :key="item.id"
            :href="`#${item.id}`"
            class="mobile-menu__link"
            @click="open = false"
          >
            <span class="mobile-menu__num">0{{ i + 1 }}</span>
            <span>{{ item.label }}</span>
            <UiIcon name="arrowUpRight" :size="20" />
          </a>
          <a href="#contact" class="mobile-menu__link" @click="open = false">
            <span class="mobile-menu__num">06</span>
            <span>{{ content.nav.contact }}</span>
            <UiIcon name="arrowUpRight" :size="20" />
          </a>
        </nav>

        <div class="mobile-menu__foot">
          <div class="lang lang--big" role="group" aria-label="Language">
            <NuxtLink
              :to="{ path: '/', hash: route.hash }"
              class="lang__item"
              :class="{ 'is-active': locale === 'ru' }"
            >
              RU
            </NuxtLink>
            <NuxtLink
              :to="{ path: '/en/', hash: route.hash }"
              class="lang__item"
              :class="{ 'is-active': locale === 'en' }"
            >
              EN
            </NuxtLink>
          </div>
          <a :href="cvHref" download class="btn btn--primary" @click="open = false">
            <UiIcon name="download" :size="18" />
            {{ content.actions.cv }}
          </a>
        </div>
      </div>
    </Transition>
  </header>
</template>
