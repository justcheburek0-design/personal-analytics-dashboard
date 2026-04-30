# Deployment Guide

## 🚀 Развертывание

### Требования
- Node.js >= 14.0.0
- npm или yarn
- Доступ к Telegram MTProto API

### Шаг 1: Установка зависимостей
```bash
cd /root/.openclaw/workspace/daily-projects/2026-04-30-analytics-dashboard
npm install
```

### Шаг 2: Настройка
Убедитесь, что Telegram MTProto API настроен:
- Credentials: `/root/.openclaw/workspace/skills/telegram-history/api_credentials.json`
- Session: `/root/.openclaw/workspace/skills/telegram-history/session/user.session`

### Шаг 3: Запуск
```bash
node server.js
```

Сервер запустится на порту 3010.

### Шаг 4: Проверка
Откройте в браузере: http://64.188.65.145:3010

## 🔧 Конфигурация

### Порт
По умолчанию: 3010  
Изменить в `server.js`:
```javascript
const PORT = 3010;
```

### Кэширование
По умолчанию: 5 минут  
Изменить в `server.js`:
```javascript
if (Date.now() - statsCache.lastUpdate < 5 * 60 * 1000)
```

### Автообновление
По умолчанию: 5 минут  
Изменить в `public/app.js`:
```javascript
setInterval(loadData, 5 * 60 * 1000);
```

## 📊 Мониторинг

### Health Check
```bash
curl http://64.188.65.145:3010/api/health
```

### Логи
Сервер выводит логи в консоль:
```
✅ Analytics Dashboard running on http://64.188.65.145:3010
📊 Features: Telegram stats, Projects stats, Charts, Cache
```

## 🐛 Troubleshooting

### Проблема: Сервер не запускается
**Решение:** Проверьте, что порт 3010 свободен:
```bash
lsof -i :3010
```

### Проблема: Нет данных из Telegram
**Решение:** Проверьте Telegram API credentials:
```bash
cd /root/.openclaw/workspace/skills/telegram-history
python3 -c "import json; print(json.load(open('api_credentials.json')))"
```

### Проблема: Графики не отображаются
**Решение:** Проверьте консоль браузера (F12) на ошибки JavaScript

## 🔐 Безопасность

- Сервер слушает на `0.0.0.0` (все интерфейсы)
- CORS включен для всех источников
- Нет аутентификации (для личного использования)
- Данные кэшируются только на сервере

## 📈 Производительность

- Кэширование: 5 минут
- Lazy loading графиков
- Debounce для resize events
- Минимальные зависимости

## 🔄 Обновление

```bash
cd /root/.openclaw/workspace/daily-projects/2026-04-30-analytics-dashboard
git pull  # если используется git
npm install
node server.js
```

## 📝 Логирование

Все логи выводятся в stdout:
```bash
node server.js > logs.txt 2>&1
```

## 🛑 Остановка

```bash
# Найти процесс
ps aux | grep "node server.js"

# Остановить
kill <PID>
```

## 🔧 Production

Для production рекомендуется использовать PM2:
```bash
npm install -g pm2
pm2 start server.js --name analytics-dashboard
pm2 save
pm2 startup
```

---

**Время развертывания:** ~2 минуты  
**Сложность:** Легко  
**Статус:** ✅ Готово к использованию
