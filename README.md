# GUSTO-Website
GUSTO — public static prototype for visual review. Homepage: `index.html`; business model: `business-model.html`; roadmap: `roadmap.html`. Shared visual styles and responsive navigation: `assets/site.css` and `assets/site.js`.

[Франшиза v1](franchise.html) — калькулятор сценариев, демонстрация кабинета и локальное сохранение заявки без отправки.

Исправление вёрстки франшизы — первый экран использует собственный класс fr-hero и общий центрированный контейнер сайта. Ограничение 550 px для вводного абзаца главной страницы к нему не применяется.

[Инвесторам](investors.html) — калькулятор доли и дивидендов при полном распределении условной прибыли, демо кабинета и памятка. Без приёма средств и персональных данных.


## Публикация на [gusto.ltd](https://gusto.ltd/)

Cloudflare Workers Static Assets · `gusto-site`. GitHub Pages отключён. Изменения ветки main сами по себе не публикуются.

1. Добавьте новые публичные файлы в список в `build.mjs`. Скрипт пересоздаёт папку dist.
2. Выполните `node build.mjs` и проверьте сайт локально через `npx wrangler dev --local` с адресом gusto.ltd в заголовке Host. Для просмотра в обычном браузере используйте статический сервер из dist.
3. Из авторизованной среды Cloudflare выполните `npx wrangler deploy`. Настройки доменов и раздачи файлов находятся в wrangler.jsonc.
4. Проверьте пять страниц и редирект с www с сохранением пути. Для отката используйте предыдущую версию Worker в Cloudflare.
