// Client-only reveal animations. Content stays visible without JS.
export default defineNuxtPlugin(() => {
  if (typeof window === 'undefined') return

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce) return

  document.documentElement.classList.add('has-motion')

  let observer: IntersectionObserver | null = null

  function getObserver() {
    if (observer) return observer
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            observer?.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )
    return observer
  }

  function scan() {
    document.querySelectorAll<HTMLElement>('.reveal:not(.is-in)').forEach((el) => {
      getObserver().observe(el)
    })
  }

  const start = () => {
    scan()
    // Re-scan after hydration / route changes
    const mo = new MutationObserver(() => scan())
    mo.observe(document.body, { childList: true, subtree: true })
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true })
  } else {
    start()
  }
})
