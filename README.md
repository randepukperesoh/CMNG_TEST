# Organisation Directory

Приложение для просмотра и локального управления справочником организаций, зданий и видов деятельности.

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

## Запуск

```bash
pnpm install
pnpm dev
```

Приложение будет доступно на `http://localhost:3000`.

Для production-сборки:

```bash
pnpm build
pnpm start
```

## Переменные окружения

Создайте `.env` по примеру:

```bash
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=/api/backend
API_URL=http://localhost:8000
API_KEY=1
```

- `NEXT_PUBLIC_API_URL` используется browser axios-клиентом.
- `API_URL` используется server-side запросами и Next proxy-route.
- `API_KEY` прокидывается на backend как `X-API-Key`.
- Browser ходит в backend через whitelist proxy `/api/backend`.

- `pnpm dev` - запуск dev-сервера.
- `pnpm build` - production-сборка.

## Архитектура

Проект разложен по FSD-слоям:

- `src/app` - Next.js App Router, layouts, providers, route handlers.
- `src/screens` - страницы уровня FSD.
- `src/widgets` - крупные UI-блоки: список, карта, header, дерево активностей.
- `src/features` - пользовательские сценарии: фильтры, редактор организации, переключение вида.
- `src/entities` - бизнес-сущности и API: организации, здания, активности.
- `src/shared` - общий UI, axios-клиент, конфиги, утилиты.

## Реализованный функционал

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

## Работа с API

Для запросов используется axios-клиент из `src/shared/api/client.ts`.

На клиенте запросы идут через `NEXT_PUBLIC_API_URL`, по умолчанию это `/api/backend`.
Next proxy-route разрешает только нужные read-only GET endpoint'ы и добавляет server-side `X-API-Key`.

TanStack Query используется для server-state:

- список организаций;
- детальная организация;
- справочники зданий и активностей;
- состояние загрузки и ошибок.

## Важное ограничение backend

В доступном backend API нет POST/PUT/PATCH/DELETE endpoint'ов для создания и редактирования организаций.

Поэтому форма создания/редактирования работает в local-only режиме:

- созданные организации сохраняются в Zustand store;
- Zustand store persist'ится в `localStorage`;
- локальные изменения накладываются поверх данных backend через overlay-слой;
- после refresh данные сохраняются в браузере, но не отправляются на backend;
- при очистке `localStorage` локально созданные/отредактированные данные исчезнут.

Это сделано намеренно, чтобы не мутировать TanStack Query cache как основное хранилище и не симулировать несуществующие write-запросы backend.
