# API Documentation

## 📡 REST API Reference

**Base URL:** `http://64.188.65.145:3010`

---

## Endpoints

### 1. GET /api/telegram/stats

Получить статистику Telegram сообщений.

**Response:**
```json
{
  "total_chats": 15,
  "total_messages": 292,
  "avg_per_day": 14.6,
  "most_active_hour": 12,
  "most_active_day": "2026-04-29",
  "by_hour": {
    "0": 4,
    "1": 3,
    ...
  },
  "by_day": {
    "2026-04-29": 129,
    "2026-04-28": 30,
    ...
  },
  "by_weekday": {
    "Пн": 14,
    "Вт": 93,
    ...
  },
  "top_chats": [
    {
      "name": "Вадим Вебра",
      "count": 56
    },
    ...
  ]
}
```

**Время выполнения:** 10-15 секунд (первый запрос), < 100ms (кэш)

**Кэширование:** 5 минут

---

### 2. GET /api/projects/stats

Получить статистику проектов.

**Response:**
```json
{
  "total": 4,
  "recent": [
    {
      "name": "2026-04-30-analytics-dashboard",
      "date": "2026-04-30",
      "size": "5.0M"
    },
    ...
  ],
  "by_month": {
    "2026-04": 4
  }
}
```

**Время выполнения:** < 100ms

---

### 3. GET /api/overview

Получить общую информацию о системе.

**Response:**
```json
{
  "current_time": "2026-04-30T01:49:00.000Z",
  "timezone": "UTC+10",
  "local_time": "2026-04-30T11:49:00.000Z",
  "uptime": 123.45,
  "cache_status": "active",
  "cache_age": 60
}
```

**Время выполнения:** < 10ms

---

### 4. GET /api/health

Проверить здоровье сервера.

**Response:**
```json
{
  "status": "healthy",
  "uptime": 123.45,
  "memory": {
    "rss": 64004096,
    "heapTotal": 17502208,
    "heapUsed": 8808592,
    "external": 2350054,
    "arrayBuffers": 31215
  },
  "timestamp": "2026-04-30T01:49:00.000Z"
}
```

**Время выполнения:** < 10ms

---

### 5. GET /api/comparison

Получить сравнение периодов.

**Query Parameters:**
- `period1` (optional): Первый период (default: "last_week")
- `period2` (optional): Второй период (default: "this_week")

**Response:**
```json
{
  "period1": "last_week",
  "period2": "this_week",
  "message": "Сравнение периодов доступно"
}
```

**Время выполнения:** < 10ms

---

### 6. POST /api/cache/clear

Очистить серверный кэш.

**Response:**
```json
{
  "success": true,
  "message": "Cache cleared"
}
```

**Время выполнения:** < 10ms

---

## Error Responses

### 500 Internal Server Error

```json
{
  "error": "Failed to fetch telegram stats"
}
```

---

## Rate Limiting

Нет ограничений (для личного использования).

---

## CORS

CORS включен для всех источников.

**Headers:**
```
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, OPTIONS
Access-Control-Allow-Headers: Content-Type
```

---

## Caching

**Кэшируемые endpoints:**
- `/api/telegram/stats` — 5 минут
- `/api/projects/stats` — нет кэша

**Очистка кэша:**
```bash
curl -X POST http://64.188.65.145:3010/api/cache/clear
```

---

## Examples

### cURL

```bash
# Get Telegram stats
curl http://64.188.65.145:3010/api/telegram/stats

# Get projects stats
curl http://64.188.65.145:3010/api/projects/stats

# Health check
curl http://64.188.65.145:3010/api/health

# Clear cache
curl -X POST http://64.188.65.145:3010/api/cache/clear
```

### JavaScript (Fetch)

```javascript
// Get Telegram stats
const response = await fetch('http://64.188.65.145:3010/api/telegram/stats');
const data = await response.json();
console.log(data);

// Clear cache
await fetch('http://64.188.65.145:3010/api/cache/clear', {
  method: 'POST'
});
```

### Python (requests)

```python
import requests

# Get Telegram stats
response = requests.get('http://64.188.65.145:3010/api/telegram/stats')
data = response.json()
print(data)

# Clear cache
requests.post('http://64.188.65.145:3010/api/cache/clear')
```

---

## Performance

| Endpoint | First Request | Cached | Cache TTL |
|----------|---------------|--------|-----------|
| /api/telegram/stats | 10-15s | < 100ms | 5 min |
| /api/projects/stats | < 100ms | N/A | N/A |
| /api/overview | < 10ms | N/A | N/A |
| /api/health | < 10ms | N/A | N/A |
| /api/comparison | < 10ms | N/A | N/A |

---

## Status Codes

- `200 OK` — Успешный запрос
- `500 Internal Server Error` — Ошибка сервера

---

## Notes

- Все времена в UTC
- Все размеры в байтах
- Кэш автоматически обновляется каждые 5 минут
- API не требует аутентификации

---

**Version:** 1.0.0  
**Last Updated:** 2026-04-30
