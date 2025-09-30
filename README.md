# Next.js Interactive Test App

Демонстрационное приложение на Next.js с интерактивными эффектами, модальными окнами и WebSocket-счетчиком.

## Страницы

1. **Home** – интерактивная сетка с неоновыми линиями и эффектом частиц при клике.  
2. **Dashboard** – SSR посты с фильтром, пагинацией и скелетон-загрузкой.  
3. **Profile** – модальное окно с текстовым и файловым инпутом, неоновые точки на фоне.  
4. **Live** – WebSocket счетчик с частицами и мини-фейерверком.

## Установка

```bash
# Клонируем репозиторий
git clone https://github.com/dmitrychervochkin/itwebs-test.git
cd my-app

# Устанавливаем зависимости
npm install

# Запуск приложения 
npm run dev

# В отдельном терминале запуск Mock WebSocket Server
node server.js