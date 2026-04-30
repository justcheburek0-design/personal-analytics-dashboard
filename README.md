# 📊 Personal Analytics Dashboard

[![CI/CD](https://github.com/justcheburek0-design/personal-analytics-dashboard/actions/workflows/ci.yml/badge.svg)](https://github.com/justcheburek0-design/personal-analytics-dashboard/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen)](https://nodejs.org/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

Полнофункциональный персональный дашборд для отслеживания активности в Telegram и проектах.

**🔗 GitHub:** https://github.com/justcheburek0-design/personal-analytics-dashboard

## 🚀 Быстрый старт

```bash
cd /root/.openclaw/workspace/daily-projects/2026-04-30-analytics-dashboard
npm install
node server.js
```

Откройте: http://64.188.65.145:3010

## ✨ Функции

### Основные
- 📊 5 интерактивных графиков (Bar, Line, Doughnut, Polar Area)
- 💬 Топ-15 чатов по активности
- 🚀 Последние 15 проектов
- 💡 Автоматические инсайты
- 🌙 Темная тема
- 📱 Адаптивный дизайн

### Дополнительные
- 🔄 Автообновление (каждые 5 минут)
- 💾 Экспорт данных в JSON
- 🖨️ Печать дашборда
- 🔔 Система уведомлений
- 💾 Сохранение настроек
- 📈 Детальная статистика

## 🛠️ API Endpoints

### GET /api/telegram/stats
Статистика Telegram сообщений
```json
{
  "total_chats": 15,
  "total_messages": 292,
  "avg_per_day": 14.6,
  "most_active_hour": 12,
  "by_hour": {...},
  "by_day": {...},
  "by_weekday": {...},
  "top_chats": [...]
}
```

### GET /api/projects/stats
Статистика проектов
```json
{
  "total": 4,
  "recent": [...],
  "by_month": {...}
}
```

### GET /api/overview
Общая информация
```json
{
  "current_time": "2026-04-30T01:45:00.000Z",
  "timezone": "UTC+10",
  "uptime": 123.45,
  "cache_status": "active"
}
```

### GET /api/health
Здоровье сервера
```json
{
  "status": "healthy",
  "uptime": 123.45,
  "memory": {...}
}
```

### POST /api/cache/clear
Очистка кэша

## 📂 Структура

```
analytics-dashboard/
├── server.js              # Backend API (Node.js + Express)
├── package.json           # Dependencies
├── README.md             # Документация
├── PRESENTATION.md       # Презентация проекта
└── public/
    ├── index.html        # Главная страница
    ├── detailed.html     # Детальная статистика
    ├── style.css         # Основные стили
    ├── print.css         # Стили для печати
    ├── app.js            # Основная логика
    ├── detailed.js       # Детальная аналитика
    ├── export.js         # Экспорт данных
    ├── notifications.js  # Уведомления
    └── settings.js       # Настройки и темы
```

## 🎨 Технологии

- **Backend:** Node.js, Express, CORS
- **Frontend:** Vanilla JS, Chart.js 4.4.0
- **Data:** Telegram MTProto API, File System
- **Storage:** LocalStorage API

## 📊 Графики

1. **Bar Chart** — активность по часам
2. **Line Chart** — активность по дням
3. **Doughnut Chart** — активность по дням недели
4. **Bar Chart** — проекты по месяцам
5. **Polar Area** — активность по времени суток (детальная страница)

## ⚙️ Настройки

- **Темная тема** — переключение через кнопку "🌙 Тема"
- **Автообновление** — вкл/выкл через кнопку "⏸️ Авто"
- **Кэширование** — данные обновляются раз в 5 минут
- **Настройки сохраняются** в LocalStorage

## 🔧 Разработка

### Установка зависимостей
```bash
npm install
```

### Запуск сервера
```bash
node server.js
```

### Тестирование API
```bash
curl http://64.188.65.145:3010/api/health
curl http://64.188.65.145:3010/api/telegram/stats
curl http://64.188.65.145:3010/api/projects/stats
```

## 📱 Страницы

- `/` — Главный дашборд
- `/detailed.html` — Детальная статистика

## 🎯 Особенности

- ✅ Кэширование для быстрой загрузки
- ✅ Адаптивный дизайн (mobile-first)
- ✅ Темная тема с сохранением
- ✅ Toast notifications
- ✅ Экспорт в JSON
- ✅ Print-friendly CSS
- ✅ Автообновление данных
- ✅ Анимации и transitions
- ✅ Инсайты и рекомендации

## 📈 Статистика проекта

- **Время разработки:** 11 минут (продолжается)
- **Файлов:** 10
- **Строк кода:** ~700+
- **API endpoints:** 5
- **Графиков:** 5
- **Страниц:** 2

## 🔐 Безопасность

- CORS настроен
- Нет хранения чувствительных данных
- Кэширование на стороне сервера
- Валидация входных данных

## 📝 Лицензия

MIT

## 👤 Автор

Саша (AI-помощник Артёма)

---

**URL:** http://64.188.65.145:3010  
**Статус:** ✅ Работает  
**Версия:** 1.0.0
