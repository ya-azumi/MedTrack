# MedTrack — информационная система учёта пациентов

Учебный проект по УП.02.01, тема 9: предприятие — больница, задача — учёт пациентов.

## Что находится в проекте

- `index.js` — точка входа Expo;
- `App.js` — навигация и сборка экранов;
- `data/data.json` — 14 исходных записей пациентов;
- `src/components/` — кнопка и карточка пациента;
- `src/hooks/` — загрузка и сохранение в AsyncStorage, авторизация;
- `src/screens/` — Login, Home, Details, Stats;
- `src/utils/patients.js` — поиск, фильтры, сортировка, проверка, статистика;
- `tests/filters.test.js` — автоматические тесты логики;
- `../db/` — SQLite-схема из четырёх связанных таблиц, данные, SQL-запросы;
- `assets/` — диаграммы и макеты экранов для отчёта.

Папки `node_modules` и `.expo` создаются автоматически при установке и запуске. В архив их класть не нужно.

## Запуск с нуля в Windows и VS Code

### 1. Установить Node.js

Скачайте LTS-версию с <https://nodejs.org/> и установите её. После установки полностью закройте и снова откройте VS Code, иначе терминал не увидит новую команду `npm`.

Проверка в терминале VS Code:

```powershell
node --version
npm --version
```

### 2. Открыть нужную папку

Важно открыть именно папку приложения, а не всю папку `УП`. В VS Code: **File → Open Folder...** → выберите

```text
УП\project\hospital-app
```

Проверка в терминале:

```powershell
Get-Location
Test-Path .\package.json
```

Вторая команда должна вывести `True`. Если вывела `False`, вы открыли не ту папку — вернитесь к шагу 2.

### 3. Установить зависимости

```powershell
npm install
```

Появится папка `node_modules` — это нормально, она нужна только на вашем компьютере. Установка занимает несколько минут.

### 4. Запустить приложение

```powershell
npm start
```

В меню Expo:

- `w` — открыть в браузере;
- `a` — открыть Android-эмулятор (если он установлен);
- QR-код — открыть в приложении Expo Go на телефоне.

Сразу в браузере:

```powershell
npm run web
```

Если Expo ругается на кэш или старый процесс, нажмите `Ctrl+C` и выполните:

```powershell
npx expo start -c
```

### 5. Войти в приложение

```text
Логин: doctor
Пароль: doctor123
```

Роль регистратуры:

```text
Логин: registry
Пароль: registry123
```

## Проверка логики без запуска приложения

```powershell
npm test
```

Ожидаемый результат:

```text
PASS: 10 групп проверок логики фильтрации, сортировки и статистики
```

## Как сохраняются данные

При первом запуске список берётся из `data/data.json`. После любых изменений полный массив записывается в AsyncStorage под ключом `practice:hospital-patients:v1`, поэтому правки остаются после перезапуска. Чтобы начать демонстрацию заново, очистите данные приложения в Expo Go или эмуляторе либо измените ключ в `src/hooks/usePatients.js`.

## SQLite-модель для отчёта

Мобильное приложение по заданиям 3–4 хранит данные в AsyncStorage. Отдельная SQL-модель лежит в `project/db`:

- `departments` — отделения;
- `doctors` — врачи;
- `patients` — пациенты;
- `appointments` — приёмы.

Файлы: `schema.sql` (структура), `seed.sql` (данные), `queries.sql` (запросы), `hospital.db` (готовая база).

Готовая база уже лежит в папке, пересоздавать её не нужно. Если потребуется собрать заново, из папки `project` выполните:

```powershell
cd ..
python -c "import sqlite3; c = sqlite3.connect('db/hospital.db'); c.executescript(open('db/schema.sql', encoding='utf-8').read()); c.executescript(open('db/seed.sql', encoding='utf-8').read()); c.commit(); print('SQLite database created')"
cd hospital-app
```

## Что сдаётся

- `project/hospital-app` — исходный код приложения;
- `project/db` — база данных и SQL-файлы;
- `doc` — отчёт по практике и отчёты по заданиям 1–4;
- `Задания` — исходные материалы.

## Частые проблемы

| Симптом | Причина и решение |
| --- | --- |
| `npm` не распознан | Node.js не установлен или VS Code не перезапущен после установки |
| `Unable to resolve module` | Зависимости не установлены — выполните `npm install` в папке `hospital-app` |
| Белый экран в браузере | Остановите сервер и запустите `npx expo start -c` |
| `Project is incompatible with this version of Expo Go` | Версия приложения Expo Go на телефоне новее, чем SDK проекта. Обновите сам проект (`npm install expo@^58.0.0` и `npx expo install --fix`) |