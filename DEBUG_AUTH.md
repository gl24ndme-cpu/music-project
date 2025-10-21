# 🔍 Отладка авторизации

## 📍 Где хранятся данные пользователей

### LocalStorage браузера:
- **Ключ:** `music_app_users`
- **Расположение:** DevTools → Application → Local Storage → localhost:4200
- **Формат:** JSON массив пользователей

### Cookies:
- **Ключ:** `access_token`
- **Расположение:** DevTools → Application → Cookies → localhost:4200

## 🔧 Компонент отладки

На странице поиска добавлен компонент отладки, который показывает:

1. **👥 Пользователи** - все зарегистрированные пользователи
2. **🎵 Плейлисты** - все созданные плейлисты
3. **📄 Все данные localStorage** - полный дамп localStorage
4. **🔑 Текущий токен** - активный токен авторизации

## 🧪 Пошаговая отладка

### Шаг 1: Очистка данных
1. Откройте DevTools (F12)
2. Перейдите в Application → Local Storage
3. Удалите все ключи или нажмите "Очистить все данные" в компоненте отладки

### Шаг 2: Регистрация нового пользователя
1. Зарегистрируйтесь с новыми данными
2. Проверьте в компоненте отладки, что пользователь появился
3. Убедитесь, что пароль сохранился

### Шаг 3: Попытка входа
1. Попробуйте войти с теми же данными
2. Откройте DevTools → Console
3. Посмотрите на логи отладки:
   ```
   🔍 Login attempt: {username: "test", password: "123456"}
   👥 Stored users: [{id: 123, email: "test@test.com", ...}]
   👤 Found user: {id: 123, email: "test@test.com", ...}
   🔐 Password valid: true/false
   🔐 Expected password: "123456"
   🔐 Provided password: "123456"
   ```

### Шаг 4: Анализ проблемы

#### Если "User not found":
- Проверьте, что пользователь сохранился в localStorage
- Убедитесь, что вводите правильный email/username

#### Если "Invalid password":
- Сравните "Expected password" и "Provided password" в логах
- Убедитесь, что пароли совпадают

## 🐛 Частые проблемы

### Проблема 1: Данные не сохраняются
**Решение:** Проверьте, что localStorage не заблокирован браузером

### Проблема 2: Пароли не совпадают
**Решение:** Убедитесь, что при регистрации пароль сохраняется правильно

### Проблема 3: Токен не создается
**Решение:** Проверьте, что пользователь найден и пароль верный

## 🔍 Ручная проверка localStorage

### В DevTools Console:
```javascript
// Посмотреть всех пользователей
console.log(JSON.parse(localStorage.getItem('music_app_users')));

// Посмотреть токен
console.log(document.cookie);

// Очистить все данные
localStorage.clear();
```

## 📝 Пример правильных данных

### Пользователь в localStorage:
```json
{
  "id": 1703123456789,
  "email": "test@example.com",
  "username": "testuser",
  "password": "123456",
  "favoriteSongs": [],
  "favoriteArtists": [],
  "favoritePlaylists": [],
  "favoriteAlbums": [],
  "recently_played": [],
  "playlists": []
}
```

### Токен в cookies:
```
access_token=eyJ1c2VySWQiOjE3MDMxMjM0NTY3ODksInRpbWVzdGFtcCI6MTcwMzEyMzQ1Njc4OX0=
```

## 🚀 Готово к отладке!

1. Запустите приложение: `npm start`
2. Откройте http://localhost:4200
3. Перейдите на страницу поиска
4. Используйте компонент отладки для проверки данных
5. Попробуйте зарегистрироваться и войти
6. Проверьте логи в консоли браузера

**Теперь вы можете точно увидеть, где проблема!** 🔍
