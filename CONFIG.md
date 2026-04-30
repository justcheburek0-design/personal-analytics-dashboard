# Configuration Guide

## 📝 Конфигурация

### config.json

Файл конфигурации для настройки сервера и функций.

```json
{
  "server": {
    "port": 3010,
    "host": "0.0.0.0"
  },
  "cache": {
    "ttl": 300000,
    "enabled": true
  },
  "telegram": {
    "maxChats": 30,
    "maxMessagesPerChat": 150
  },
  "projects": {
    "directory": "/root/.openclaw/workspace/daily-projects",
    "maxRecent": 15
  },
  "features": {
    "autoRefresh": true,
    "autoRefreshInterval": 300000,
    "darkTheme": false,
    "notifications": true
  }
}
```

---

## Параметры

### Server

- **port** (number): Порт сервера (default: 3010)
- **host** (string): Хост сервера (default: "0.0.0.0")

### Cache

- **ttl** (number): Время жизни кэша в миллисекундах (default: 300000 = 5 минут)
- **enabled** (boolean): Включить кэширование (default: true)

### Telegram

- **maxChats** (number): Максимум чатов для анализа (default: 30)
- **maxMessagesPerChat** (number): Максимум сообщений на чат (default: 150)

### Projects

- **directory** (string): Путь к папке с проектами
- **maxRecent** (number): Количество последних проектов (default: 15)

### Features

- **autoRefresh** (boolean): Автообновление по умолчанию (default: true)
- **autoRefreshInterval** (number): Интервал автообновления в мс (default: 300000)
- **darkTheme** (boolean): Темная тема по умолчанию (default: false)
- **notifications** (boolean): Уведомления включены (default: true)

---

## Использование

Конфигурация загружается автоматически при запуске сервера.

Для изменения параметров отредактируйте `config.json` и перезапустите сервер:

```bash
node server.js
```

---

**Version:** 1.0.0
