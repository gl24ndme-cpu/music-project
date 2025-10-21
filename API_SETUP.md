# Настройка API для поиска музыки

## Текущее состояние
По умолчанию приложение использует **демо-данные** для поиска, чтобы избежать проблем с внешними API.

## Переключение на реальный Deezer API

### Вариант 1: Использование RapidAPI (рекомендуется)

1. **Получите RapidAPI ключ:**
   - Зарегистрируйтесь на [RapidAPI](https://rapidapi.com/)
   - Найдите API "Deezer API" 
   - Подпишитесь на бесплатный план
   - Скопируйте ваш API ключ

2. **Обновите API ключ в коде:**
   ```typescript
   // В файле src/app/core/services/api.service.ts
   headers = headers.set(
     'X-RapidAPI-Key',
     'ВАШ_RAPIDAPI_КЛЮЧ_ЗДЕСЬ'  // Замените на ваш ключ
   );
   ```

3. **Включите реальный API:**
   ```typescript
   // В методе getBySearch раскомментируйте:
   const path = `search?q=${encodeURIComponent(word)}`;
   return this._request('GET', path).pipe(
     catchError(() => this.fallbackApi.getMockSearchResults(word))
   );
   
   // И закомментируйте:
   // return this.fallbackApi.getMockSearchResults(word);
   ```

### Вариант 2: Прямое использование Deezer API

1. **Создайте CORS proxy сервер** (например, на Heroku):
   ```javascript
   // server.js
   const express = require('express');
   const { createProxyMiddleware } = require('http-proxy-middleware');
   
   const app = express();
   
   app.use('/api', createProxyMiddleware({
     target: 'https://api.deezer.com',
     changeOrigin: true,
     pathRewrite: {
       '^/api': ''
     }
   }));
   
   app.listen(process.env.PORT || 3000);
   ```

2. **Обновите API сервис:**
   ```typescript
   private _requestPrivateAPI(method: Method, path: string): Observable<any> {
     const url = `https://ваш-cors-proxy.herokuapp.com/api/` + path;
     return this.http.request(method, url);
   }
   ```

### Вариант 3: Использование альтернативных API

#### Spotify Web API
```typescript
// Требует OAuth аутентификацию
const SPOTIFY_CLIENT_ID = 'ваш_client_id';
const SPOTIFY_CLIENT_SECRET = 'ваш_client_secret';
```

#### Last.fm API
```typescript
// Бесплатный API с ограничениями
const LASTFM_API_KEY = 'ваш_api_key';
const url = `http://ws.audioscrobbler.com/2.0/?method=track.search&track=${query}&api_key=${LASTFM_API_KEY}&format=json`;
```

## Текущие настройки

### Демо-режим (по умолчанию)
- ✅ Работает без внешних API
- ✅ Показывает демо-результаты поиска
- ✅ Полностью автономно

### Реальный API
- ⚠️ Требует настройки API ключей
- ⚠️ Может иметь ограничения по запросам
- ⚠️ Зависит от доступности внешних сервисов

## Рекомендации

1. **Для разработки:** Используйте демо-режим
2. **Для продакшена:** Настройте RapidAPI с платным планом
3. **Для тестирования:** Создайте собственный CORS proxy

## Отладка проблем

### Проблема: "Failed to load response data"
**Решение:** 
1. Проверьте API ключ
2. Убедитесь, что у вас есть интернет
3. Проверьте CORS настройки

### Проблема: "CORS error"
**Решение:**
1. Используйте CORS proxy
2. Или настройте серверную часть

### Проблема: "API rate limit exceeded"
**Решение:**
1. Обновите план подписки
2. Добавьте задержки между запросами
3. Используйте кэширование

## Готово! 🎵

После настройки API поиск будет работать с реальными данными из Deezer.
