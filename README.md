# Organisation Directory

SPA-приложение для просмотра и локального управления справочником организаций, зданий и видов деятельности.

Проект рассчитан на запуск через Docker: compose поднимает PostgreSQL, миграции, backend и frontend. Все переменные окружения берутся из корневого `.env`.

## Быстрый Запуск

1. Создайте `.env` из примера:

```bash
cp .env.example .env
```

2. Поднимите проект:

```bash
docker compose up -d --build
```

3. Заполните базу демо-данными:

```bash
docker compose exec backend python seed.py
```

4. Откройте приложение:

```text
http://localhost:3000
```

Swagger backend:

```text
http://localhost:8000/docs
```

Остановить контейнеры:

```bash
docker compose down
```

Полностью сбросить базу:

```bash
docker compose down -v
docker compose up -d --build
docker compose exec backend python seed.py
```

## Переменные Окружения

Docker Compose читает значения из корневого `.env`. Актуальный набор переменных лежит в `.env.example`.

Основные переменные:

```bash
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=/api/backend
API_URL=http://localhost:8000
DOCKER_API_URL=http://backend:8000
API_KEY=1

POSTGRES_DB=info_map
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres

APP_CONFIG__RUN__HOST=0.0.0.0
APP_CONFIG__RUN__PORT=8000
APP_CONFIG__DB__URL=postgresql+asyncpg://postgres:postgres@db:5432/info_map
APP_CONFIG__DB__ECHO=True
APP_CONFIG__DB__POOL_SIZE=50
APP_CONFIG__DB__MAX_OVERFLOW=10
```

Что важно:

- `NEXT_PUBLIC_API_URL` используется браузерным axios-клиентом.
- `API_URL` используется frontend при локальном запуске без Docker.
- `DOCKER_API_URL` используется frontend-контейнером для server-side запросов к backend внутри compose-сети.
- `API_KEY` прокидывается в backend и в Next proxy как `X-API-Key`.
- `APP_CONFIG__DB__URL` подключает backend к PostgreSQL внутри compose-сети.

Значения не захардкожены в Dockerfile. `docker-compose.yml` передает их из `.env` в контейнеры и build args.

## Локальный Frontend Без Docker

Если backend уже запущен отдельно:

```bash
pnpm install
pnpm dev
```

Frontend будет доступен на:

```text
http://localhost:3000
```

Для production-сборки:

```bash
pnpm build
pnpm start
```

## Скрипты

- `pnpm dev` - запуск frontend dev-сервера.
- `pnpm build` - production-сборка frontend.
- `pnpm start` - запуск production-сборки frontend.
- `pnpm lint` - проверка ESLint.
- `pnpm lint:fix` - ESLint с автоисправлением.
- `pnpm typecheck` - проверка TypeScript.
- `pnpm format` - форматирование Prettier.
- `pnpm format:check` - проверка форматирования.
- `pnpm check:dead-code` - проверка неиспользуемого кода через Knip.
- `pnpm quality` - lint, typecheck и build.

## Стек

- Next.js 16 App Router
- TypeScript
- Tailwind CSS
- shadcn/ui + Radix UI
- TanStack Query
- Zustand
- React Hook Form + Zod
- Axios
- React Leaflet
- ESLint, Prettier, Knip, Husky, lint-staged, Commitlint
- Docker Compose

## Архитектура

Проект разложен по Feature-Sliced Design:

- `src/app` - Next.js App Router, layouts, providers, route handlers.
- `src/screens` - страницы уровня FSD.
- `src/widgets` - крупные UI-блоки: список, карта, header, дерево активностей.
- `src/features` - пользовательские сценарии: фильтры, редактор организации, переключение вида.
- `src/entities` - бизнес-сущности и API: организации, здания, активности.
- `src/shared` - общий UI, axios-клиент, конфиги, утилиты.

Backend находится в `backend/` и поднимается через `docker-compose.yml`.

## Реализованный Функционал

- Главная страница со списком организаций.
- Пагинация списка.
- Поиск организации по названию.
- Фильтр по зданию.
- Фильтр по виду деятельности с отображением вложенности.
- Переход на страницу организации.
- Детальная страница организации.
- Телефоны, адрес здания, виды деятельности.
- Дерево видов деятельности до 3 уровней по `parent_id`.
- Модалка создания и редактирования организации.
- Валидация формы через Zod.
- Динамические поля телефонов.
- Select здания.
- Multiselect/tree для видов деятельности.
- Карта организаций через React Leaflet.
- Группировка маркеров по зданиям.
- Клик по зданию на карте показывает список организаций в нем.

## Работа С API

Для запросов используется axios-клиент из `src/shared/api/client.ts`.

Браузер ходит в backend через Next proxy-route:

```text
/api/backend
```

Proxy разрешает только нужные read-only GET endpoints и добавляет server-side `X-API-Key`.

TanStack Query используется для server-state:

- список организаций;
- детальная организация;
- справочники зданий и активностей;
- состояния загрузки и ошибок.

## Ограничение Backend

В доступном backend API нет POST/PUT/PATCH/DELETE endpoints для создания и редактирования организаций.

Поэтому форма создания/редактирования работает в local-only режиме:

- созданные и измененные организации сохраняются в Zustand store;
- store persist'ится в `localStorage`;
- локальные изменения накладываются поверх backend-данных через overlay-слой;
- после refresh данные сохраняются в браузере, но не отправляются на backend;
- при очистке `localStorage` локально созданные и отредактированные данные исчезнут.

Это сделано намеренно: TanStack Query cache не используется как основное хранилище и приложение не имитирует несуществующие write-запросы backend.
