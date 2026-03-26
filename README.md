# Межвузовский кампус "Байкал"

## Запуск

### Локальная разработка

```bash
npm run dev

# Открыть http://localhost:5173
```

### Docker

```bash
# Сборка и запуск
docker compose up -d
```
## Деплой

Сайт доступен по адресу: **https://kampus.begmatov.dev**

## Авторизация

- **Email**: `it_bur_2026_79@bsu.ru`
- **Пароль**: `1VdU0Uz0`

```
@echo off
echo Запуск сервера...
start cmd /k "npm run dev"

echo Ожидание запуска сервера...
timeout /t 5 /nobreak >nul

echo Открытие браузера...
start http://localhost:5173
```
