# Playwright UI Tests (Demo Project)

Проект демонстрирует использование **Playwright** с архитектурой **Page Object Model (POM)**, интеграцией **Allure Reports** и переменными окружения через `.env`.

---

## Стек технологий
- [Playwright](https://playwright.dev) — фреймворк для end-to-end тестирования  
- [Allure](https://docs.qameta.io/allure) — система визуальных отчётов  
- [dotenv](https://www.npmjs.com/package/dotenv) — для работы с переменными окружения  
- JavaScript (ESM)  

---

## Структура проекта

├── pages/ # Page Object Model (страницы)
│ ├── LoginPage.js
│ ├── InventoryPage.js
│ └── CartPage.js
│
├── tests
│ ├── login.spec.js
│ ├── sort.spec.js
│ └── cart.spec.js
│
├── .env # Переменные окружения (логин, пароль, BASE_URL)
├── .gitignore
├── playwright.config.js
├── package.json
└── README.md

---

## Установка
```bash
# Установка зависимостей
npm install

# Создать файл .env в корне проекта
USERNAME=standard_user
PASSWORD=secret_sauce
BASE_URL=https://www.saucedemo.com/

# Запуск тестов
npm run test
***
# Запуск с Allure:
npm run test:allure
## Отчёты Allure
npm run test:allure
#№ Генерация отчетов
npm run test:allure # Запуск тестов
npm run allure:generate # Создание отчета
npm run allure:open # Просмотреть отчет

**Пример сценариев**
Авторизация с валидными/невалидными данными
Сортировка товаров по имени и цене
Добавление и удаление товара из корзины

*** Автор: ***
👤 Олег
QA Engineer / Test Automation Trainee
✉️ stivrat91@yandex.ru
TG: @Heimdor