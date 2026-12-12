# RUMYAN1X: портфолио веб-разработчика

Статический сайт на HTML, CSS и JavaScript. Сборка и зависимости не нужны, все пути относительные, поэтому сайт работает по адресу `/portfolio/` на GitHub Pages.

## Структура
- `index.html`: главная страница, кейсы проектов лежат в `<dialog>` в конце файла.
- `designs.html`, `designs.css`, `designs.js`: галерея демо-сайтов с фильтром.
- `reviews.html`, `reviews.css`, `reviews.js`: отзывы. Форма открывает готовый текст в Telegram, а при включённой базе сохраняет отзыв в Supabase (см. `SUPABASE-SETUP.md`).
- `admin.html`, `admin.js`: модерация отзывов, работает только с базой.
- `styles.css`, `script.js`: общая дизайн-система и поведение (см. `DESIGN.md`).
- `demos/`: шесть самостоятельных демо-сайтов.
- `assets/brand`, `assets/work`, `assets/fonts`: фирменная ветвь, экраны проектов, шрифты. Источники в `assets/CREDITS.md`.

## Локальный запуск
`python -m http.server 8000`, затем откройте `http://localhost:8000`.

## Публикация
Settings → Pages → Deploy from a branch → `main` → `/(root)`. В корень репозитория `Teezya/portfolio` загрузите все файлы из корня папки и папки `assets` и `demos`.

Не загружайте `portfolio/` (старая копия сайта), `design-references/` (чужие изображения и личные фото татуировки), `_screenshots/` и `_backup-2026-12-12/`.

## Форма заявки
Контакт задан в `index.html` в атрибуте `action` формы `#contact-form`, для отзывов в константе `TELEGRAM` в `reviews.js`.

## Достоверность
Modo Testing обозначен как реализованный проект, Qolday и Atelier как концепции. На экранах Modo Testing настоящий интерфейс с демонстрационными данными.
