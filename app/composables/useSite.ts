import { ru } from '~/data/ru'
import { en } from '~/data/en'

export function useSite() {
  const route = useRoute()
  const locale = computed<'ru' | 'en'>(() => (route.path.startsWith('/en') ? 'en' : 'ru'))
  const content = computed(() => (locale.value === 'en' ? en : ru))
  const switchPath = computed(() => (locale.value === 'en' ? '/' : '/en/'))
  const cvHref = '/resume/Skobtsov-Roman-Frontend-TeamLead.pdf'

  return { locale, content, switchPath, cvHref }
}
