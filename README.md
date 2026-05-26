# ERP.AERO File API

REST API сервис для управления файлами с JWT-аутентификацией и поддержкой мультиустройственных сессий.

## Технологии

- Node.js, TypeScript, Express.js
- Sequelize ORM, MySQL
- JWT + Refresh tokens
- multer (загрузка файлов)

## Требования

- Node.js 18+
- MySQL 8.0+

## Установка и запуск

```bash
git clone <repo-url>
cd test_aero_zharnikov.v
npm install
```

Создать базу данных:

```sql
CREATE DATABASE file_api;
```

Скопировать `.env.example` в `.env` и заполнить данные:

```bash
cp .env.example .env
```

Запуск:

```bash
# Development
npm run dev

# Production
npm run build
npm start
```

## Переменные окружения

| Переменная     | Описание                    | Пример          |
|----------------|-----------------------------|-----------------|
| DB_HOST        | Хост базы данных            | localhost       |
| DB_PORT        | Порт базы данных            | 3306            |
| DB_NAME        | Название базы данных        | file_api        |
| DB_USER        | Пользователь БД             | root            |
| DB_PASSWORD    | Пароль БД                   |                 |
| JWT_SECRET     | Секрет для JWT              | your-secret-key |
| JWT_EXPIRES_IN | Время жизни access token    | 10m             |
| PORT           | Порт сервера                | 3000            |

## API

### Аутентификация

| Метод | Роут               | Auth | Описание                         |
|-------|---------------------|------|----------------------------------|
| POST  | /signup             | -    | Регистрация (id + password)      |
| POST  | /signin             | -    | Логин, возвращает JWT + refresh  |
| POST  | /signin/new_token   | -    | Обновление JWT по refresh token  |
| GET   | /info               | JWT  | Возвращает id пользователя       |
| GET   | /logout             | JWT  | Инвалидация текущей сессии       |

### Файлы

| Метод  | Роут              | Auth | Описание           |
|--------|--------------------|------|---------------------|
| POST   | /file/upload       | JWT  | Загрузка файла      |
| GET    | /file/list         | JWT  | Список файлов       |
| GET    | /file/:id          | JWT  | Информация о файле  |
| GET    | /file/download/:id | JWT  | Скачивание файла    |
| PUT    | /file/update/:id   | JWT  | Замена файла        |
| DELETE | /file/delete/:id   | JWT  | Удаление файла      |

### Примеры запросов

**Регистрация:**
```bash
curl -X POST http://localhost:3000/signup \
  -H "Content-Type: application/json" \
  -d '{"id": "user@example.com", "password": "secret123"}'
```

**Логин:**
```bash
curl -X POST http://localhost:3000/signin \
  -H "Content-Type: application/json" \
  -d '{"id": "user@example.com", "password": "secret123"}'
```

**Обновление токена:**
```bash
curl -X POST http://localhost:3000/signin/new_token \
  -H "Content-Type: application/json" \
  -d '{"refreshToken": "<refresh_token>"}'
```

**Информация о пользователе:**
```bash
curl http://localhost:3000/info \
  -H "Authorization: Bearer <access_token>"
```

**Загрузка файла:**
```bash
curl -X POST http://localhost:3000/file/upload \
  -H "Authorization: Bearer <access_token>" \
  -F "file=@/path/to/file.pdf"
```

**Список файлов:**
```bash
curl "http://localhost:3000/file/list?page=1&list_size=10" \
  -H "Authorization: Bearer <access_token>"
```

**Скачивание файла:**
```bash
curl http://localhost:3000/file/download/1 \
  -H "Authorization: Bearer <access_token>" \
  -o downloaded_file
```

**Удаление файла:**
```bash
curl -X DELETE http://localhost:3000/file/delete/1 \
  -H "Authorization: Bearer <access_token>"
```

**Выход:**
```bash
curl http://localhost:3000/logout \
  -H "Authorization: Bearer <access_token>"
```
