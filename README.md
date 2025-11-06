# stryker-demo

Демонстрация мутационного тестирования с помощью Stryker и Vitest на TypeScript.

## 📋 Описание

Проект содержит функцию `pascalToCamelCase`, которая конвертирует строки из PascalCase в camelCase, с полным покрытием тестами и мутационным тестированием.

## 🚀 Установка

```bash
# Клонировать репозиторий
git clone https://github.com/alexandrsashin/stryker-demo.git
cd stryker-demo

# Установить зависимости
npm install
```

## 🧪 Запуск тестов

### Запуск тестов с Vitest

```bash
# Запустить тесты в watch режиме
npm test

# Запустить тесты один раз
npm run test:run

# Запустить тесты с coverage
npm run test:coverage
```

### Запуск мутационного тестирования с Stryker

```bash
# Запустить Stryker mutation testing
npm run stryker
```

После выполнения Stryker создаст HTML-отчет в файле `mutation-report.html`, который можно открыть в браузере для детального анализа мутантов.

## 📊 Результаты

Текущий **Mutation Score: 100%** 🎉

- ✅ 5 мутантов создано
- ✅ 5 мутантов убито
- ✅ 0 мутантов выжило

## 🛠 Технологии

- **TypeScript** - строгая типизация
- **Vitest** - быстрый фреймворк для тестирования
- **Stryker** - инструмент для мутационного тестирования

## 📁 Структура проекта

```
stryker-demo/
├── src/
│   ├── pascalToCamelCase.ts       # Основная функция
│   └── pascalToCamelCase.test.ts  # Тесты
├── .gitignore
├── package.json
├── tsconfig.json                   # Конфигурация TypeScript
├── vitest.config.js                # Конфигурация Vitest
├── stryker.config.js               # Конфигурация Stryker
└── README.md
```

## 💡 Что такое мутационное тестирование?

Мутационное тестирование проверяет качество тестов, внося небольшие изменения (мутации) в код и проверяя, обнаружат ли тесты эти изменения. Если тест не обнаруживает мутацию, значит тест недостаточно строгий.

## 📖 Пример использования

```typescript
import { pascalToCamelCase } from "./pascalToCamelCase";

pascalToCamelCase("PascalCase"); // 'pascalCase'
pascalToCamelCase("HTTPResponse"); // 'hTTPResponse'
pascalToCamelCase(""); // ''
```

## 📝 Лицензия

ISC
