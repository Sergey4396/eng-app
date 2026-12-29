# Eng App API

Node.js (CommonJS) API для eng-app: аккаунты, сессии, профиль и прогресс пользователей.

## Файлы

- `index.js` — точка входа (Express 5), CORS, `/health`, подключение роутов.
- `config.js` — настройки из переменных окружения (`PORT`, `HOST`, `DATABASE_URL`, `DATABASE_SSL`, `CORS_ORIGINS`, `SESSION_TTL_DAYS`, `BCRYPT_ROUNDS`).
- `db.js` — пул `pg`.
- `schema.js` — автоматическое создание таблиц (`users`, `sessions`, `profiles`, `checklist_progress`, `learning_progress`).
- `auth.js`, `routes/auth.js` — регистрация, вход, выход, `me`; токен сессии (bcrypt + sha256-хэш в БД).
- `routes/profile.js` — профиль: счётчик заходов (`POST /visit`), раскладка клавиатуры (`PATCH /`).
- `routes/checklist.js` — отметки чек-листов и словаря (в т.ч. массовая загрузка `POST /bulk`).
- `routes/learning.js` — выполненные шаги уроков (в т.ч. `POST /bulk`).

## Развёртывание на сервере Timeweb (109.73.194.197)

- Каталог: `/opt/eng-app-api` (пользователь `engapp`), зависимости: `npm install --omit=dev`.
- `/etc/eng-app-api.env` (root:engapp, 640):
  ```
  PORT=4400
  HOST=127.0.0.1
  DATABASE_URL=postgres://eng_app:<пароль>@127.0.0.1:5432/eng_app
  DATABASE_SSL=disable
  CORS_ORIGINS=https://sergey4396-eng-app-7bde.twc1.net,https://english.riabinin.net,http://localhost:3000,http://127.0.0.1:3000
  SESSION_TTL_DAYS=90
  BCRYPT_ROUNDS=10
  ```
- systemd: `eng-app-api.service` (`WorkingDirectory=/opt/eng-app-api`, `ExecStart=/usr/bin/node index.js`).
- Caddy: `eng.109.73.194.197.sslip.io { reverse_proxy 127.0.0.1:4400 }`.
