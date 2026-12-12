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
Прежний проект Supabase больше не существует, поэтому база отключена и форма отзывов отправляет текст через Telegram. Чтобы вернуть модерацию, создай новый проект Supabase, впиши его Project URL и publishable key в `supabase-config.js` и поставь `enabled: true`. Публичный ключ можно хранить на сайте при включённом RLS. Никогда не добавляй service_role/secret key в репозиторий.

## 4. Опубликовать
Загрузи файлы сайта (список в `README.md`) в корень GitHub-репозитория `Teezya/portfolio`. Убедись, что `index.html`, `reviews.html`, `admin.html`, `supabase-schema.sql`, `supabase-config.js` лежат в корне сайта.

## 5. Адреса
- Главная: `/portfolio/`
- Отзывы: `/portfolio/reviews.html`
- Вход администратора: `/portfolio/admin.html`

Отзывы отправляются со статусом `pending`. Публичный список читает только `approved`. Админ-панель требует Supabase Auth и UUID, внесённый в `review_admins`.
