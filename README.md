# Front Test

Стартовый проект для тестового задания: Next.js 16 App Router, TypeScript, Tailwind CSS, shadcn/ui, React Hook Form + Zod, TanStack Query и Zustand.

## Команды

```bash
pnpm install
pnpm dev
pnpm quality
```

## Env

```bash
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=/api/backend
API_URL=http://localhost:8000
API_KEY=1
```

`NEXT_PUBLIC_API_URL` ведет axios-клиент на Next proxy. `API_URL` и `API_KEY` используются proxy-route, который ходит в бекенд и подставляет `X-API-Key`. Swagger бекенда доступен на `http://localhost:8000/docs#/`.

## Скрипты

- `pnpm dev` - локальная разработка.
- `pnpm build` - production-сборка.
- `pnpm lint` / `pnpm lint:fix` - ESLint.
- `pnpm typecheck` - строгая проверка TypeScript.
- `pnpm format` / `pnpm format:check` - Prettier с сортировкой Tailwind-классов.
- `pnpm check:dead-code` - поиск неиспользуемого кода через Knip.
- `pnpm ui:add` - добавление shadcn/ui компонентов.

## Архитектура

Проект разложен по FSD-слоям:

- `src/app` - Next.js App Router, провайдеры и глобальные стили.
- `src/pages` - слой страниц FSD.
- `src/widgets` - крупные интерфейсные блоки.
- `src/features` - пользовательские сценарии.
- `src/entities` - бизнес-сущности и их модели.
- `src/shared` - общие UI-компоненты, API-клиент, конфиг и утилиты.
