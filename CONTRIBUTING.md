# Contributing Guide

## 🤝 Как внести вклад

Спасибо за интерес к проекту! Вот как можно помочь:

---

## 🐛 Сообщить о баге

1. Проверьте, что баг ещё не был сообщён
2. Создайте issue с описанием:
   - Что произошло
   - Что ожидалось
   - Шаги для воспроизведения
   - Версия браузера/Node.js

---

## 💡 Предложить функцию

1. Создайте issue с описанием:
   - Зачем нужна функция
   - Как она должна работать
   - Примеры использования

---

## 🔧 Внести изменения

### 1. Fork проекта

```bash
git clone https://github.com/yourusername/analytics-dashboard.git
cd analytics-dashboard
```

### 2. Создайте ветку

```bash
git checkout -b feature/amazing-feature
```

### 3. Внесите изменения

- Следуйте стилю кода
- Добавьте комментарии
- Обновите документацию

### 4. Протестируйте

```bash
npm install
node server.js
# Проверьте все функции
```

### 5. Commit

```bash
git add .
git commit -m "Add amazing feature"
```

### 6. Push

```bash
git push origin feature/amazing-feature
```

### 7. Pull Request

Создайте PR с описанием изменений.

---

## 📝 Стиль кода

### JavaScript

- Используйте `const`/`let` вместо `var`
- Точка с запятой обязательна
- 2 пробела для отступов
- Комментарии на русском

### CSS

- BEM naming convention
- Mobile-first подход
- Комментарии для секций

### Commits

Формат: `<type>: <description>`

Типы:
- `feat`: Новая функция
- `fix`: Исправление бага
- `docs`: Документация
- `style`: Форматирование
- `refactor`: Рефакторинг
- `test`: Тесты
- `chore`: Обслуживание

Примеры:
```
feat: Add dark theme toggle
fix: Fix chart rendering on mobile
docs: Update API documentation
```

---

## ✅ Checklist

Перед PR убедитесь:

- [ ] Код работает
- [ ] Тесты пройдены
- [ ] Документация обновлена
- [ ] Нет console.log
- [ ] Код отформатирован
- [ ] Commit messages правильные

---

## 🎯 Приоритеты

**High Priority:**
- Исправление багов
- Улучшение производительности
- Безопасность

**Medium Priority:**
- Новые функции
- Улучшение UX
- Документация

**Low Priority:**
- Рефакторинг
- Оптимизация кода

---

## 📞 Контакты

Вопросы? Свяжитесь:
- GitHub Issues
- Email: (добавить)

---

**Спасибо за вклад! 🎉**
