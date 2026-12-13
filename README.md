# RUMYAN1X: портфолио веб-разработчика

Сайт: https://teezya.github.io/rumyanex/

Статический сайт на HTML, CSS и JavaScript. Сборка и зависимости не нужны, все пути относительные, поэтому сайт работает по адресу `/rumyanex/` на GitHub Pages.

## Структура
- `index.html`: главная страница, кейсы проектов лежат в `<dialog>` в конце файла.
- `designs.html`, `designs.css`, `designs.js`: галерея демо-сайтов с фильтром.
- `reviews.html`, `reviews.css`, `reviews.js`: отзывы. Форма открывает готовый текст в Telegram, а при включённой базе сохраняет отзыв в Supabase (см. `SUPABASE-SETUP.md`).
- `admin.html`, `admin.js`: модерация отзывов, работает только с базой.
- `supabase-client.js`: загрузка Supabase SDK для отзывов и админ-панели. Версия закреплена и проверяется по хешу, как обновить, написано в файле.
- `404.html`: страница для несуществующих адресов. В ней указан `<base href="/rumyanex/">`.
- `styles.css`, `script.js`: общая дизайн-система и поведение (см. `DESIGN.md`).
- `demos/`: шесть самостоятельных демо-сайтов.
- `assets/brand`, `assets/work`, `assets/fonts`: фирменная ветвь, экраны проектов, шрифты. Источники в `assets/CREDITS.md`.

## Локальный запуск
`python -m http.server 8000`, затем откройте `http://localhost:8000`.

## Публикация
Репозиторий `Teezya/rumyanex`, Settings → Pages → Deploy from a branch → `main` → `/(root)`. После отправки изменений в `main` сайт обновляется сам.

- Ссылки внутри сайта относительные. Полный адрес указан только в `canonical`, `og:url`, `og:image`, JSON-LD, `sitemap.xml` и `robots.txt`, а также в `<head>` каждого демо и в `<base>` файла `404.html`. При смене домена поменяйте его там.
- Поисковики читают `robots.txt` только из корня домена, поэтому файл в `/rumyanex/` начнёт действовать после подключения своего домена. До этого отправьте `sitemap.xml` через Google Search Console.
- `design-references/` (личные фото и чужие изображения) исключена через `.gitignore`. Не добавляйте её в репозиторий.
- `portfolio/` и `_backup-2026-12-12/` это старые версии сайта, `_screenshots/` снимки экранов. Сайт их не использует.

## Форма заявки
Контакт задан в `index.html` в атрибуте `action` формы `#contact-form`, для отзывов в константе `TELEGRAM` в `reviews.js`.

## Достоверность
Modo Testing обозначен как реализованный проект, Qolday и Atelier как концепции. На экранах Modo Testing настоящий интерфейс с демонстрационными данными.
