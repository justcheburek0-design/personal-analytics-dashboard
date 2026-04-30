# Performance Guide

## ⚡ Руководство по производительности

Оптимизация и мониторинг производительности дашборда.

---

## 📊 Текущие метрики

### Backend
- **Uptime:** Стабильный
- **Memory usage:** ~64MB
- **Response time:** < 100ms (с кэшем)
- **Cache hit rate:** ~95%

### Frontend
- **Page load:** < 1s
- **First paint:** < 500ms
- **Interactive:** < 1.5s
- **Bundle size:** ~50KB (без Chart.js)

---

## 🚀 Оптимизации

### 1. Кэширование

**Backend кэш (5 минут):**
```javascript
if (Date.now() - statsCache.lastUpdate < 5 * 60 * 1000) {
  return statsCache.data; // Быстрый ответ
}
```

**Преимущества:**
- ✅ Первый запрос: 10-15s
- ✅ Последующие: < 100ms
- ✅ Снижение нагрузки на Telegram API

**Настройка:**
```json
{
  "cache": {
    "ttl": 300000,  // 5 минут
    "enabled": true
  }
}
```

### 2. Lazy Loading

**Графики загружаются по мере необходимости:**
```javascript
// Графики создаются только после загрузки данных
async function loadData() {
  const data = await fetch('/api/telegram/stats');
  createCharts(data); // Только после получения данных
}
```

### 3. Debounce

**Оптимизация resize events:**
```javascript
let resizeTimeout;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => {
    // Обновление графиков
  }, 250); // Задержка 250ms
});
```

### 4. Минимальные зависимости

**Только необходимое:**
- Express (backend)
- CORS (backend)
- Chart.js (frontend)
- Vanilla JS (без jQuery, React, etc.)

---

## 📈 Мониторинг

### Performance API

**Автоматический мониторинг:**
```javascript
window.addEventListener('load', () => {
  const perfData = performance.timing;
  const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
  console.log(`Page load: ${pageLoadTime}ms`);
});
```

**Метрики:**
- Page load time
- Connect time
- Render time

### Health Check

**Проверка здоровья сервера:**
```bash
curl http://64.188.65.145:3010/api/health
```

**Ответ:**
```json
{
  "status": "healthy",
  "uptime": 123.45,
  "memory": {
    "rss": 64004096,
    "heapTotal": 17502208,
    "heapUsed": 8808592
  }
}
```

---

## 🔧 Рекомендации

### Backend

**1. Увеличить кэш для production:**
```json
{
  "cache": {
    "ttl": 600000  // 10 минут
  }
}
```

**2. Добавить Redis:**
```javascript
const redis = require('redis');
const client = redis.createClient();
// Использовать Redis вместо in-memory кэша
```

**3. Compression middleware:**
```javascript
const compression = require('compression');
app.use(compression());
```

### Frontend

**1. Минификация:**
```bash
# Минифицировать JS/CSS для production
npm install -g terser
terser app.js -o app.min.js
```

**2. CDN для Chart.js:**
```html
<!-- Уже используется CDN -->
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0"></script>
```

**3. Service Worker (будущее):**
```javascript
// Кэширование на клиенте
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js');
}
```

---

## 📊 Бенчмарки

### API Endpoints

| Endpoint | First Request | Cached | Cache TTL |
|----------|---------------|--------|-----------|
| /api/telegram/stats | 10-15s | < 100ms | 5 min |
| /api/projects/stats | < 100ms | N/A | N/A |
| /api/overview | < 10ms | N/A | N/A |
| /api/health | < 10ms | N/A | N/A |

### Page Load

| Metric | Time | Target |
|--------|------|--------|
| First Paint | < 500ms | ✅ |
| Interactive | < 1.5s | ✅ |
| Full Load | < 2s | ✅ |

### Memory Usage

| Component | Usage | Limit |
|-----------|-------|-------|
| Backend | ~64MB | 512MB |
| Frontend | ~20MB | 100MB |

---

## 🐛 Troubleshooting

### Медленная загрузка

**Проблема:** Первый запрос занимает > 15s

**Решение:**
1. Проверьте Telegram API
2. Уменьшите `maxChats` в config.json
3. Уменьшите `maxMessagesPerChat`

**Пример:**
```json
{
  "telegram": {
    "maxChats": 15,        // Было: 30
    "maxMessagesPerChat": 100  // Было: 150
  }
}
```

### Высокое использование памяти

**Проблема:** Memory usage > 100MB

**Решение:**
1. Очистите кэш: `POST /api/cache/clear`
2. Перезапустите сервер
3. Уменьшите TTL кэша

### Графики не обновляются

**Проблема:** Данные не обновляются

**Решение:**
1. Проверьте кэш: `GET /api/overview`
2. Очистите кэш вручную
3. Проверьте автообновление (должно быть включено)

---

## 📈 Оптимизация для production

### 1. Environment Variables

```bash
export NODE_ENV=production
export PORT=3010
export CACHE_TTL=600000
```

### 2. PM2 для управления процессами

```bash
npm install -g pm2
pm2 start server.js --name analytics-dashboard
pm2 save
```

### 3. Nginx как reverse proxy

```nginx
server {
  listen 80;
  server_name analytics.example.com;
  
  location / {
    proxy_pass http://localhost:3010;
    proxy_cache my_cache;
    proxy_cache_valid 200 5m;
  }
}
```

### 4. HTTPS

```bash
# Let's Encrypt
certbot --nginx -d analytics.example.com
```

---

## 🎯 Цели производительности

### Текущие (v1.0.0)
- ✅ Page load < 2s
- ✅ API response < 100ms (cached)
- ✅ Memory < 100MB
- ✅ Uptime > 99%

### Будущие (v2.0.0)
- [ ] Page load < 1s
- [ ] API response < 50ms
- [ ] Memory < 50MB
- [ ] Uptime > 99.9%

---

## 📊 Мониторинг в production

### Логирование

```javascript
// Winston для логирования
const winston = require('winston');
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});
```

### Метрики

```javascript
// Prometheus для метрик
const prometheus = require('prom-client');
const httpRequestDuration = new prometheus.Histogram({
  name: 'http_request_duration_ms',
  help: 'Duration of HTTP requests in ms',
  labelNames: ['method', 'route', 'status_code']
});
```

---

**Последнее обновление:** 2026-04-30  
**Версия:** 1.0.0
