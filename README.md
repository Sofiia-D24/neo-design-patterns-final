# Домашка - Фінальний проєкт

# «Генератор резюме з JSON‑опису»

## Опис завдання

У цьому фінальному домашньому завданні необхідно реалізувати генератор резюме, який демонструє застосування п'яти патернів проектування: Facade, Template Method, Factory Method, Composite, Decorator.

Завдання має на меті навчити вас:

- Правильно застосовувати патерни проектування в практичних сценаріях
- Створювати модульну, розширювану архітектуру
- Структурувати код з використанням патернів

Необхідно сформувати самодостатню HTML‑сторінку‑резюме, яка будується з єдиного джерела даних — файл `resume.json`. Усі стилі фіксовані у `styles.css`, сторонніх бібліотек або фреймворків не використовуємо. Після компіляції `main.ts` і відкриття `index.html` сторінка повинна безпомилково відобразити повне резюме, а проєкти з прапорцем `"isRecent": true` — підсвітити червоним.

## Структура проекту

```
/
├── index.html                  # Статичний макет сторінки
├── resume.json                 # Джерело даних для сторінки
├── vite.config.js              # Конфігурація Vite
├── tsconfig.json               # Конфігурація TypeScript
├── dist/                       # Директорія для збірки
└── src/
    ├── styles.css              # Базові стилі + .highlight
    ├── facade/
    │   └── ResumePage.ts       # Фасад проєкту
    ├── importer/
    │   ├── AbstractImporter.ts # Базовий Template Method
    │   └── ResumeImporter.ts   # Конкретна реалізація
    ├── blocks/                 # Конкретні блоки резюме
    │   ├── BlockFactory.ts     # Factory Method
    │   ├── HeaderBlock.ts
    │   ├── SummaryBlock.ts
    │   ├── ExperienceBlock.ts  # Composite‑контейнер
    │   ├── ProjectBlock.ts
    │   ├── EducationBlock.ts
    │   └── SkillsBlock.ts
    ├── decorators/
    │   └── HighlightDecorator.ts
    ├── models/
    │   └── ResumeModel.ts      # Типи внутрішньої моделі
    └── main.ts                 # Точка входу
```

## Запуск проекту

1. Встановлення залежностей:

   ```bash
   npm install
   ```

2. Режим розробки:

   ```bash
   npm run dev
   ```

3. Збірка для продакшену:

   ```bash
   npm run build
   ```

4. Попередній перегляд збірки:
   ```bash
   npm run preview
   ```

## Технології

- TypeScript
- Vite (збірка та розробка)
- Патерни проектування
- JSON для зберігання даних
- CSS для стилізації
# neo-design-patterns-final

Генератор резюме на основі п'яти патернів проєктування.

## Патерни

- **Facade** — `ResumePage.init()` приховує деталі завантаження JSON, обробки та рендерингу за одним методом.
- **Template Method** — `AbstractImporter` визначає алгоритм `import()`: `validate → map → render`. `ResumeImporter` реалізує всі три кроки.
- **Factory Method** — `BlockFactory.createBlock(type, model)` створює потрібний клас блоку залежно від типу.
- **Composite** — `ExperienceBlock` містить список `ProjectBlock` і рекурсивно рендерить їх усередині себе.
- **Decorator** — `applyHighlight()` додає клас `.highlight` до проєктів з `isRecent: true`, не змінюючи їхню внутрішню логіку рендеру.

## Запуск

```bash
npm install
npm run dev
```

Збірка:
```bash
npm run build
```

## Як додати новий блок (наприклад Certificates)

1. Додати тип даних `CertificatesData` у `models/ResumeModel.ts`.
2. Створити клас `CertificatesBlock` у `blocks/`, що реалізує `IBlock`.
3. Додати `'certificates'` у `BlockType` та гілку у `BlockFactory.createBlock()`.
4. Додати дані `certificates` у `resume.json`.
5. Додати `'certificates'` у список `blockTypes` у `ResumeImporter.render()`.