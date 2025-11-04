# Портфолио Frontend Разработчика

Адаптивный, быстрый и удобный для работодателей сайт-портфолио для демонстрации навыков frontend разработки, проектов и контактной информации.

## Особенности

- **Адаптивный дизайн**: Работает на мобильных устройствах, планшетах и настольных компьютерах
- **Современный стек технологий**: Построен с использованием React и Vite для высокой производительности
- **Чистый код**: Семантический HTML, организованный CSS и хорошо структурированные компоненты
- **Доступность**: Базовые ARIA атрибуты, навигация с клавиатуры и правильный контраст
- **Оптимизация производительности**: Минимизированные ресурсы и эффективная структура компонентов

## Стек технологий

- **Frontend**: React (Vite)
- **Стилизация**: Plain CSS
- **Деплой**: Vercel/Netlify/GitHub Pages

## Структура проекта

```
/src
  /components
  /pages
  /styles
  /assets
```

## Компоненты

1. **Header** - Навигация с мобильным меню
2. **Hero** - Вводная секция с кнопками вызова
3. **About** - Личная информация и отображение навыков
4. **Projects** - Фильтруемая витрина проектов с тегами
5. **Contact** - Форма с валидацией и ссылками на соцсети
6. **Footer** - Авторские права и дополнительная навигация

## Начало работы

### Предварительные требования

- Node.js (v14 or higher)
- npm or yarn

### Установка

1. Клонируйте репозиторий:
   ```bash
   git clone <repository-url>
   ```

2. Перейдите в директорию проекта:
   ```bash
   cd portfolio
   ```

3. Установите зависимости:
   ```bash
   npm install
   ```

### Разработка

Запустите сервер разработки:
```bash
npm run dev
```

Приложение будет доступно по адресу `http://localhost:5173`

### Сборка

Создайте production сборку:
```bash
npm run build
```

Предварительный просмотр production сборки:
```bash
npm run preview
```

## Деплой

Этот проект можно развернуть на:

- Vercel
- Netlify
- GitHub Pages

### Деплой на Vercel

1. Запушьте код в GitHub
2. Зарегистрируйтесь/войдите в Vercel
3. Нажмите "New Project"
4. Импортируйте ваш репозиторий GitHub
5. Следуйте шагам деплоя

### Деплой на Netlify

1. Соберите проект: `npm run build`
2. Перетащите папку `dist` в Netlify

### Деплой на GitHub Pages

1. Установите пакет gh-pages: `npm install gh-pages --save-dev`
2. Добавьте эти скрипты в package.json:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
3. Задеплойте: `npm run deploy`

## Выполненные требования

✅ Semantic HTML5 markup
✅ Plain CSS (no Tailwind)
✅ Responsive design (mobile/tablet/desktop)
✅ Cross-browser compatibility
✅ Basic accessibility features
✅ Project showcase with filtering
✅ Contact form with validation
✅ Optimized images (implementation ready)
✅ Clean code organization
✅ README documentation
✅ At least 3 sample projects
✅ Smooth scrolling navigation

## Дополнительные функции (Не реализованы)

- Dark mode toggle
- CMS integration
- Translations (i18n)
- Unit tests
- CI/CD pipeline

## Лицензия

This project is licensed under the MIT License.