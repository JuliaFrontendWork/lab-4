const { defineConfig } = require('cypress');

module.exports = defineConfig({
  // Налаштування E2E-тестування
  e2e: {
    // Базова адреса тестованого сайту
    baseUrl: 'https://demo.opencart.cn',

    // Після завершення тесту не потрібно зберігати відео
    video: false,

    // Розмір вікна браузера
    viewportWidth: 1280,
    viewportHeight: 720,
  },
});
