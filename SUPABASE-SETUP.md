# Подключение отзывов RUMYAN1X

## 1. Создать таблицы и политики
Открой Supabase Dashboard → SQL Editor → New query. Скопируй весь файл `supabase-schema.sql` и нажми Run.

## 2. Создать администратора
В Supabase → Authentication → Users → Add user создай пользователя со своим email и надёжным паролем (можно включить подтверждение email). Скопируй UUID пользователя. В SQL Editor выполни:

```sql
insert into public.review_admins (user_id) values ('ВСТАВЬ_UUID_ПОЛЬЗОВАТЕЛЯ') on conflict do nothing;
```

Это единственный способ дать админ-доступ: не используй user metadata или пароль в HTML.

## 3. Включить базу
База подключена: отзывы сохраняются в Supabase и ждут модерации. Если отключить её (`enabled: false`), форма будет отправлять текст через Telegram. Чтобы перейти на другой проект Supabase, впиши его Project URL и publishable key (`sb_publishable_…`) или legacy `anon` key в `supabase-config.js` и поставь `enabled: true`. Пока URL или ключ пустые, подключения не будет. Публичный ключ можно хранить на сайте при включённом RLS. Никогда не добавляй `service_role` или `sb_secret_…` в репозиторий: такой ключ обходит RLS. Если он попадёт в конфиг, сайт не станет подключаться, но ключ всё равно будет опубликован, и его нужно сразу перевыпустить.

## 4. Опубликовать
Отправь изменённый `supabase-config.js` в ветку `main` репозитория `Teezya/rumyanex`, GitHub Pages обновит сайт сам. Убедись, что `index.html`, `reviews.html`, `admin.html`, `supabase-schema.sql`, `supabase-config.js`, `supabase-client.js` лежат в корне сайта.

## 5. Адреса
- Главная: `/rumyanex/`
- Отзывы: `/rumyanex/reviews.html`
- Вход администратора: `/rumyanex/admin.html`

Отзывы отправляются со статусом `pending`. Публичный список читает только `approved`. Админ-панель требует Supabase Auth и UUID, внесённый в `review_admins`.

## 6. Проверить RLS
В SQL Editor выполни запрос. У обеих таблиц `relrowsecurity` должно быть `true`:

```sql
select relname, relrowsecurity from pg_class
where oid in ('public.reviews'::regclass, 'public.review_admins'::regclass);
```

Затем отправь тестовый отзыв и открой `reviews.html` без входа: до публикации в админ-панели отзыв не должен быть виден.
