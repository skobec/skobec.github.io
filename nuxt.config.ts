export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  telemetry: false,
  css: [
    '@fontsource-variable/manrope/index.css',
    '@fontsource-variable/unbounded/index.css',
    '~/assets/css/main.css',
  ],
  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      htmlAttrs: {
        lang: 'ru',
      },
      title: 'Роман Скобцов — Frontend Team Lead',
      meta: [
        { name: 'theme-color', content: '#07060a' },
        { name: 'color-scheme', content: 'dark light' },
        { name: 'author', content: 'Роман Скобцов' },
        { name: 'format-detection', content: 'telephone=no' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/images/avatar.jpg' },
        { rel: 'preload', as: 'image', href: '/images/portrait.jpg', fetchpriority: 'high' },
      ],
      script: [
        {
          key: 'theme-init',
          tagPosition: 'head',
          innerHTML:
            "(function(){try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t}}catch(e){}})();",
        },
      ],
    },
  },
})
