import { ru } from '~/data/ru'
import { en } from '~/data/en'

export function usePageSeo(locale: 'ru' | 'en') {
  const c = locale === 'en' ? en : ru
  const site = 'https://skobec.github.io'
  const path = locale === 'en' ? '/en' : '/'
  const url = `${site}${path}`
  const image = `${site}/images/portrait.jpg`

  useHead({
    htmlAttrs: { lang: locale },
    link: [
      { rel: 'canonical', href: url },
      { rel: 'alternate', hreflang: 'ru', href: `${site}/` },
      { rel: 'alternate', hreflang: 'en', href: `${site}/en` },
      { rel: 'alternate', hreflang: 'x-default', href: `${site}/` },
    ],
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: locale === 'en' ? 'Roman Skobtsov' : 'Роман Скобцов',
          alternateName: locale === 'en' ? 'Роман Скобцов' : 'Roman Skobtsov',
          jobTitle: 'Frontend Team Lead',
          description: c.meta.description,
          url,
          image,
          email: 'mailto:djromeo.91@mail.ru',
          address: {
            '@type': 'PostalAddress',
            addressLocality: locale === 'en' ? 'Kazan' : 'Казань',
            addressCountry: 'RU',
          },
          sameAs: c.contact.links
            .filter((link) => link.kind !== 'mail')
            .map((link) => link.href),
          knowsAbout: [
            'Vue.js',
            'Nuxt',
            'TypeScript',
            'Pinia',
            'Vite',
            'React',
            'React Native',
            'Flutter',
            'Tailwind CSS',
            'Design Systems',
            'Team Leadership',
          ],
          alumniOf: [
            {
              '@type': 'CollegeOrUniversity',
              name:
                locale === 'en'
                  ? 'Tolyatti State University'
                  : 'Тольяттинский государственный университет',
            },
          ],
        }),
      },
    ],
  })

  useSeoMeta({
    title: c.meta.title,
    description: c.meta.description,
    author: locale === 'en' ? 'Roman Skobtsov' : 'Роман Скобцов',
    robots: 'index, follow',
    ogType: 'profile',
    ogTitle: c.meta.title,
    ogDescription: c.meta.description,
    ogUrl: url,
    ogImage: image,
    ogImageWidth: 1024,
    ogImageHeight: 950,
    ogImageAlt: c.hero.portraitAlt,
    ogLocale: locale === 'en' ? 'en_US' : 'ru_RU',
    twitterCard: 'summary_large_image',
    twitterTitle: c.meta.title,
    twitterDescription: c.meta.description,
    twitterImage: image,
  })
}
