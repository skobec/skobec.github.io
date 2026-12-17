# skobec.github.io

Персональная страница Романа Скобцова — Frontend Team Lead. Сделана на Nuxt 4 со статической генерацией и задеплоена на GitHub Pages.

## Стек

- [Nuxt 4](https://nuxt.com) + Vue 3 + TypeScript, статическая генерация (`nuxt generate`)
- Собственная i18n без библиотек: RU (`/`) и EN (`/en`), тексты в `app/data/ru.ts` и `app/data/en.ts`
- Свой CSS в `app/assets/css/main.css`, шрифты self-hosted (`@fontsource-variable/unbounded`, `@fontsource-variable/manrope`)
- Тёмная тема по умолчанию + светлая, выбор сохраняется в `localStorage`
- Анимации появления на `IntersectionObserver`, с поддержкой `prefers-reduced-motion`

## Структура

```
app/
  app.vue                 корневая оболочка
  assets/css/main.css     дизайн-система и стили страницы
  components/             секции страницы и UI-компоненты
  composables/            useSite (локаль/контент), useTheme, usePageSeo
  data/                   контент RU/EN и типы
  pages/                  index.vue (RU), en.vue (EN)
  plugins/                reveal.client.ts — анимации появления
public/
  images/                 avatar.jpg, portrait.jpg
  resume/                 PDF-резюме
  favicon.svg, robots.txt, sitemap.xml, .nojekyll
.github/workflows/deploy.yml  сборка и деплой на GitHub Pages
```

## Локальная разработка

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # статическая сборка в .output/public
npm run preview    # локальный просмотр собранной версии
```

## Редактирование контента

- Тексты, метрики, опыт, кейсы и контакты — в `app/data/ru.ts` и `app/data/en.ts`; структура описана в `app/data/types.ts`.
- Резюме для скачивания — `public/resume/Skobtsov-Roman-Frontend-TeamLead.pdf`.
- Изображения — `public/images/`.

## Деплой

Каждый push в `master` (или `main`) запускает workflow `.github/workflows/deploy.yml`: установка зависимостей, `npm run generate`, публикация `.output/public` на GitHub Pages.

В настройках репозитория **Settings → Pages → Build and deployment** источник должен быть указан **GitHub Actions**.
