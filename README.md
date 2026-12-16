# Китайский шаг

Учебный fullstack-проект — платформа для изучения китайского языка с нуля:
теория, иероглифы с пиньинем и русским переводом, примеры предложений и
интерактивные упражнения с серверной проверкой и сохранением прогресса.

## Стек

- **Next.js 15** (App Router, Server Actions, Middleware)
- **TypeScript**
- **Tailwind CSS 4**
- **Prisma ORM 6**
- **PostgreSQL 16** (клиент-серверная СУБД)
- Авторизация: email + пароль (`bcryptjs` + сессионный JWT в httpOnly-cookie через `jose`)

## Требования

- Node.js 18.19+ (рекомендуется Node.js 20+)
- Доступ к базе PostgreSQL

## Установка и запуск

```bash
# 1. Установить зависимости
npm install

# 2. Создать .env из шаблона и указать DATABASE_URL и AUTH_SECRET
cp .env.example .env
#   AUTH_SECRET можно сгенерировать: openssl rand -base64 32

# 3. Применить миграции к базе данных
npx prisma migrate deploy

# 4. Заполнить демонстрационными данными (курс, 3 урока, упражнения, тестовый аккаунт)
npx prisma db seed

# 5. Запустить в режиме разработки
npm run dev
```

Открыть: **http://localhost:3000**

### Продакшн-сборка (Docker на VPS)

В корне лежат `Dockerfile` (multi-stage, Next.js standalone) и `docker-compose.yml`
(приложение + Caddy с автоматическим HTTPS). Приложение подключается к контейнеру
PostgreSQL через общую Docker-сеть `hanyu-net`.

```bash
# На сервере в /opt/chinese-course (в .env заданы DATABASE_URL, AUTH_SECRET, DOMAIN)
docker compose up -d --build
docker compose exec -T app npx prisma migrate deploy
docker compose exec -T app npx prisma db seed
```

Обновление кода на сервере:

```bash
git pull            # либо скачать архив main.tar.gz с GitHub
docker compose up -d --build
```

### Полезные команды Prisma

```bash
npm run db:migrate   # prisma migrate dev (создание и применение миграций в dev)
npm run db:deploy    # prisma migrate deploy (применение миграций в продакшне)
npm run db:seed      # prisma db seed (идемпотентный сидер)
npm run db:studio    # визуальный просмотр базы данных
```

## Тестовый аккаунт

| Поле | Значение |
|---|---|
| Email | `student@test.ru` |
| Пароль | `password123` |

У тестового аккаунта уже пройден 1-й урок (4/4 верных ответа), чтобы в личном
кабинете сразу был виден прогресс. Также можно зарегистрировать нового
пользователя через `/register`.

## Демонстрационный курс «Китайский с нуля»

1. **Приветствия и прощания** — 你好, 您好, 早上好, 晚上好, 再见, 谢谢
2. **Знакомство** — 我, 你, 叫, 什么, 学生, 老师, конструкция «меня зовут…»
3. **Числа от 1 до 100** — 一…十, 百, десятки и вопрос о цене

Каждый урок содержит краткую теорию, 6 слов/иероглифов с пиньинем и переводом,
3 примера предложений и 4 упражнения двух типов: **выбор ответа** и
**заполнение пропуска**.

## Как устроена проверка и прогресс

- Правильные ответы (`exercise.answer`) никогда не передаются на клиент заранее.
- Ответ ученика отправляется в Server Action `submitAnswer` (`app/actions/learning.ts`),
  сравнивается с ответом из БД (регистр и пробелы нормализуются), после чего
  сохраняется `ExerciseAttempt`.
- После проверки клиент получает `isCorrect`, правильный вариант и пояснение.
- Когда отвечены все упражнения урока, `LessonProgress` помечается завершённым,
  а баллы (`score`/`total`) обновляются. Повторная проверка обновляет результат.
- В личном кабинете (`/profile`) считаются процент прохождения курса, список
  завершённых уроков, результаты каждого упражнения и предлагается кнопка
  «Продолжить обучение», ведущая на первый непройденный урок.

## Маршруты

| URL | Назначение |
|---|---|
| `/` | Главная с описанием платформы и кнопкой начала обучения |
| `/courses` | Каталог курсов |
| `/courses/[slug]` | Страница курса со списком уроков и статусами |
| `/courses/[slug]/lessons/[lessonSlug]` | Страница урока: теория, слова, примеры, упражнения |
| `/login` | Вход по email и паролю |
| `/register` | Регистрация |
| `/profile` | Личный кабинет (доступен только авторизованным) |

## Структура проекта

```
├── prisma/
│   ├── schema.prisma          # модели: User, Course, Lesson, VocabularyItem,
│   │                          # ExampleSentence, Exercise, ExerciseAttempt, LessonProgress
│   ├── migrations/            # SQL-миграции
│   └── seed.ts                # демонстрационные данные + тестовый аккаунт
├── app/
│   ├── actions/               # Server Actions: auth.ts, learning.ts
│   ├── courses/               # каталог, курс, урок
│   ├── login/ register/       # формы авторизации
│   ├── profile/               # личный кабинет
│   └── page.tsx               # главная
├── components/                # Header, Footer, AuthForm, ExerciseRunner, Icons
├── lib/                       # db.ts (PrismaClient), auth.ts (сессии JWT)
├── middleware.ts              # защита /profile
└── .env.example               # шаблон переменных окружения
```

> Примечание: в `package.json` зафиксирован `magic-string@0.30.17` через
> `overrides`, чтобы сборка работала на Node.js 18 (в новых версиях пакет ESM-only).
