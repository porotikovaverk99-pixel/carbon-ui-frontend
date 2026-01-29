// eslint.config.js
const globals = require('globals'); // Подключаем модуль globals

module.exports = [
  {
    files: ['**/*.js', '**/*.jsx'], // Укажите файлы, к которым применяется конфигурация
    languageOptions: {
      globals: {
        ...globals.browser, // Добавляем стандартные globals для браузера
        Chart: 'readonly'   // Добавляем Chart как глобальную переменную
      },
      parserOptions: {
        ecmaVersion: 'latest', // Укажите версию ECMAScript
        sourceType: 'module', // Укажите тип модуля (module или script)
        ecmaFeatures: {
          jsx: true // Добавляем поддержку JSX, если используете React
        }
      }
    },
    rules: {
      // Ваши правила ESLint здесь
    }
  }
];