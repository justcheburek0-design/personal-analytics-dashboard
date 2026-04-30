# Migration & Upgrade Guide

## 🔄 Руководство по миграции и обновлению

---

## 📦 Обновление с v1.0.0 на v1.1.0 (будущее)

### Что нового
- Фильтры по датам
- Сравнение периодов
- Экспорт в CSV
- Новые графики

### Шаги обновления

1. **Бэкап данных:**
```bash
cp -r analytics-dashboard analytics-dashboard-backup
```

2. **Обновление кода:**
```bash
cd analytics-dashboard
git pull origin main
npm install
```

3. **Обновление конфигурации:**
```bash
# Добавьте новые параметры в config.json
{
  "features": {
    "dateFilters": true,
    "periodComparison": true,
    "csvExport": true
  }
}
```

4. **Перезапуск:**
```bash
pm2 restart analytics-dashboard
```

---

## 🚀 Миграция с другого дашборда

### Из Google Analytics

**Экспорт данных:**
1. Google Analytics → Admin → Data Export
2. Скачайте CSV
3. Конвертируйте в формат дашборда

**Импорт:**
```bash
node scripts/import-from-ga.js data.csv
```

### Из Grafana

**Экспорт:**
1. Grafana → Dashboard → Export
2. Сохраните JSON

**Конвертация:**
```bash
node scripts/convert-grafana.js dashboard.json
```

---

## 🔧 Обновление зависимостей

### Проверка устаревших пакетов

```bash
npm outdated
```

### Обновление

```bash
# Обновить все
npm update

# Обновить конкретный пакет
npm update express

# Обновить до последней версии
npm install express@latest
```

### Проверка безопасности

```bash
npm audit
npm audit fix
```

---

## 📊 Миграция данных

### Экспорт текущих данных

```bash
# Через API
curl http://64.188.65.145:3010/api/telegram/stats > backup.json

# Или через UI
# Нажмите "💾 Экспорт JSON"
```

### Импорт данных

```javascript
// scripts/import-data.js
const fs = require('fs');
const data = JSON.parse(fs.readFileSync('backup.json'));
// Обработка и импорт данных
```

---

## 🔐 Миграция на HTTPS

### 1. Получить SSL сертификат

```bash
# Let's Encrypt
sudo certbot certonly --standalone -d analytics.example.com
```

### 2. Обновить конфигурацию

```javascript
// server.js
const https = require('https');
const fs = require('fs');

const options = {
  key: fs.readFileSync('/etc/letsencrypt/live/analytics.example.com/privkey.pem'),
  cert: fs.readFileSync('/etc/letsencrypt/live/analytics.example.com/fullchain.pem')
};

https.createServer(options, app).listen(443);
```

### 3. Редирект HTTP → HTTPS

```javascript
app.use((req, res, next) => {
  if (!req.secure) {
    return res.redirect('https://' + req.headers.host + req.url);
  }
  next();
});
```

---

## 🐳 Миграция на Docker

### 1. Создать Dockerfile

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .

EXPOSE 3010

CMD ["node", "server.js"]
```

### 2. Создать docker-compose.yml

```yaml
version: '3.8'

services:
  analytics:
    build: .
    ports:
      - "3010:3010"
    volumes:
      - ./config.json:/app/config.json
    restart: unless-stopped
```

### 3. Запуск

```bash
docker-compose up -d
```

---

## 📈 Миграция на облако

### AWS

**1. EC2 Instance:**
```bash
# Создать instance
aws ec2 run-instances --image-id ami-xxx --instance-type t2.micro

# Подключиться
ssh -i key.pem ubuntu@ec2-xxx.compute.amazonaws.com

# Развернуть
git clone https://github.com/yourusername/analytics-dashboard.git
cd analytics-dashboard
npm install
node server.js
```

**2. Elastic Beanstalk:**
```bash
eb init
eb create analytics-dashboard-env
eb deploy
```

### Heroku

```bash
# Создать приложение
heroku create analytics-dashboard

# Развернуть
git push heroku main

# Открыть
heroku open
```

### DigitalOcean

```bash
# Создать droplet через UI
# Подключиться
ssh root@your-droplet-ip

# Развернуть
git clone https://github.com/yourusername/analytics-dashboard.git
cd analytics-dashboard
npm install
pm2 start server.js
```

---

## 🔄 Откат версии

### Если что-то пошло не так

**1. Остановить сервер:**
```bash
pm2 stop analytics-dashboard
```

**2. Восстановить бэкап:**
```bash
rm -rf analytics-dashboard
mv analytics-dashboard-backup analytics-dashboard
cd analytics-dashboard
```

**3. Запустить:**
```bash
pm2 start server.js
```

---

## 📝 Checklist миграции

### Перед миграцией
- [ ] Создать бэкап данных
- [ ] Создать бэкап конфигурации
- [ ] Протестировать на dev окружении
- [ ] Уведомить пользователей (если есть)

### Во время миграции
- [ ] Остановить сервер
- [ ] Обновить код
- [ ] Обновить зависимости
- [ ] Обновить конфигурацию
- [ ] Запустить тесты

### После миграции
- [ ] Проверить работоспособность
- [ ] Проверить все функции
- [ ] Мониторинг ошибок
- [ ] Проверить производительность

---

## 🆘 Помощь

Проблемы с миграцией?
- Создайте issue на GitHub
- Проверьте FAQ.md
- Напишите разработчику

---

**Последнее обновление:** 2026-04-30  
**Версия:** 1.0.0
