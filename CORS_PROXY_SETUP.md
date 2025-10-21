# 🔧 Настройка CORS Proxy для Deezer API

## Проблема
Deezer API не поддерживает CORS, поэтому браузер блокирует прямые запросы с фронтенда.

## Решение 1: Локальный прокси сервер (рекомендуется)

### Шаг 1: Установка зависимостей
```bash
# В папке с proxy-server.js
npm install express http-proxy-middleware cors
```

### Шаг 2: Запуск прокси сервера
```bash
# Запуск прокси сервера
node proxy-server.js

# Или с автоперезагрузкой
npx nodemon proxy-server.js
```

### Шаг 3: Запуск Angular приложения
```bash
# В папке с Angular проектом
npm start
```

**Результат:** 
- Прокси сервер: http://localhost:3001
- Angular приложение: http://localhost:4200
- Поиск будет работать через локальный прокси!

## Решение 2: JSONP (встроено в приложение)

Приложение автоматически использует JSONP для GET запросов, если локальный прокси недоступен.

**Преимущества JSONP:**
- ✅ Работает без дополнительных серверов
- ✅ Обходит CORS ограничения
- ✅ Встроено в приложение

**Ограничения JSONP:**
- ❌ Только GET запросы
- ❌ Нет обработки ошибок HTTP
- ❌ Менее надежно

## Решение 3: Внешние CORS Proxy

Если локальный прокси и JSONP не работают, приложение автоматически попробует:

1. **AllOrigins** - `https://api.allorigins.win/raw`
2. **CORS Anywhere** - `https://cors-anywhere.herokuapp.com`
3. **ThingProxy** - `https://thingproxy.freeboard.io/fetch`
4. **CORS Proxy** - `https://corsproxy.io/`
5. **CodeTabs** - `https://api.codetabs.com/v1/proxy`

## Почему ваш NestJS бэкенд работал?

```typescript
// Ваш код работал, потому что:
@Get('deezer')
async proxyDeezer(@Query('q') q: string, @Res() res: Response) {
  const response = await fetch(`https://api.deezer.com/search?q=${q}`);
  const data = await response.json();
  res.json(data);
}
```

**Причины успеха:**
1. **Серверная сторона** - Node.js не имеет CORS ограничений
2. **Прямой доступ** - сервер может обращаться к любому API
3. **Прокси функция** - ваш бэкенд работал как прокси

## Рекомендуемый подход

### Для разработки:
```bash
# Терминал 1: Запуск прокси сервера
cd /path/to/proxy
node proxy-server.js

# Терминал 2: Запуск Angular
cd /path/to/angular
npm start
```

### Для продакшена:
1. Разверните прокси сервер на Heroku/Vercel
2. Обновите URL в `api.service.ts`
3. Или используйте JSONP (менее надежно)

## Тестирование

### Проверка прокси сервера:
```bash
curl "http://localhost:3001/deezer/search?q=eminem"
```

### Проверка Angular приложения:
1. Откройте http://localhost:4200
2. Перейдите на страницу поиска
3. Введите "eminem" в поле поиска
4. Должны появиться результаты

## Готово! 🎵

Теперь поиск через Deezer API работает без CORS ошибок!
