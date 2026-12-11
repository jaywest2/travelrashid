# travelrashid — лендинг гида в Ташкенте

Локальный превью-сайт (первый этап). Стек: Vite (vanilla JS) + GSAP ScrollTrigger + Lenis.

## Запуск
```
npm install
npm run dev        # http://localhost:5173
npm run build      # готовая сборка в папку dist
```

## Что где лежит
- `index.html` — вся страница (тексты блоков).
- `src/style.css` — дизайн: цвета в начале файла (`:root`).
- `src/main.js` — анимации и плавный скролл.
- `public/data/prices.json` — **цены** (сейчас заглушки «от … $»). Правятся без пересборки.
- `public/data/contacts.json` — **телефон, WhatsApp, Telegram**. Подставляются во все кнопки.
- `public/assets/img/` — картинки, источники в `CREDITS.md`.

## Временное (заменить)
- Цены — заглушки.
- Отзывы — 3 временных отзыва (помечены в `index.html`).
- Блок «О гиде» — текст-заглушка и место под фото.
- Машина — сгенерированная картинка, заменить на реальное фото.
- Название `travelrashid` — временное, пока нет бренда.

## Новая страница
Создать, например, `tours/samarkand.html` и добавить её в `vite.config.js` → `build.rollupOptions.input`.
