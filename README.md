# English App

Учебное веб-приложение по английскому языку (Next.js static export + собственный API на Timeweb Cloud).

## Разделы

- `/a0/`, `/a1/`, `/a2/` — курсы по уровням: чек-лист тем, уроки, словарь с озвучкой, итоговый тест, прогресс в аккаунте.
- `/kids/` — «Английский для детей»: словарь, тесты с морковками, игры.
- `/paint/` — раскраски (порт english Paint): слои, кисти, палитра, сохранение картинок.
- `/poems/`, `/english-poems/` — стихи ABC и English Poems.
- `/level-test/`, `/trainer/` — тест на уровень и клавиатурный тренажёр.

## Разработка

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # статическая сборка в out/
npm run lint
```

Переменные окружения (`.env.local`):

```
NEXT_PUBLIC_API_URL=https://eng.109.73.194.197.sslip.io
```

## Backend и база данных

Аккаунты, сессии, профиль (счётчик заходов, раскладка клавиатуры), прогресс чек-листов/словаря и уроков
хранятся в PostgreSQL на том же сервере Timeweb, что и API (Express + pg). Supabase больше не используется.

- Исходники API: `server/` (CommonJS, Node 22+, Express 5, pg, bcryptjs).
- Прод-развёртывание: `/opt/eng-app-api`, systemd-сервис `eng-app-api`, `/etc/eng-app-api.env`,
  PostgreSQL `eng_app` (127.0.0.1:5432), reverse proxy Caddy: `https://eng.109.73.194.197.sslip.io`.
- Основные методы API: `/api/auth/*`, `/api/profile`, `/api/profile/visit`, `/api/checklist`, `/api/learning`, `/health`.
- Схема БД создаётся автоматически при старте API (`server/schema.js`).
