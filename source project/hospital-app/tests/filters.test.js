// Тесты логики приложения. Загружают настоящий модуль src/utils/patients.js,
// поэтому проверяют именно тот код, который работает в приложении.
const fs = require('fs');
const path = require('path');
const assert = require('assert');

const sourcePath = path.join(__dirname, '..', 'src', 'utils', 'patients.js');
const source = fs
  .readFileSync(sourcePath, 'utf8')
  .replace(/^\s*export\s+/gm, ''); // убираем export, чтобы выполнить модуль в Node

const moduleExports = new Function(
  `${source}\nreturn { filterAndSortPatients, patientStats, getCategories, validatePatient, SORT_OPTIONS, getNextPatientId, makePatient };`
)();

const { filterAndSortPatients, patientStats, getCategories, validatePatient, SORT_OPTIONS, getNextPatientId, makePatient } = moduleExports;
const items = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'data.json'), 'utf8'));

// 1. Набор данных соответствует требованиям задания
assert.equal(items.length >= 12, true, 'в JSON должно быть не менее 12 записей');
assert.equal(new Set(items.map(item => item.id)).size, items.length, 'id должны быть уникальны');
assert.equal(getCategories(items).length >= 3, true, 'нужно минимум три категории');
assert.equal(new Set(items.map(item => item.completed)).size, 2, 'нужны оба значения completed');

// 2. Поиск игнорирует регистр и пробелы по краям
assert.equal(filterAndSortPatients(items, { query: '  ковАЛЁВА  ' }).length, 1);

// 3. Фильтры по отделению и статусу работают вместе
const filtered = filterAndSortPatients(items, {
  category: 'Хирургическое отделение',
  status: 'На лечении',
});
assert.equal(filtered.length > 0, true);
assert.equal(
  filtered.every(item => item.subject === 'Хирургическое отделение' && item.completed === false),
  true
);

// 4. Сортировка по сроку лечения идёт по возрастанию
const byHours = filterAndSortPatients(items, { sort: 'hoursAsc' }).map(item => item.estimatedHours);
assert.deepEqual(byHours, [...byHours].sort((a, b) => a - b));

// 5. Исходный порядок совпадает с порядком JSON
assert.deepEqual(
  filterAndSortPatients(items, { sort: 'original' }).map(item => item.id),
  items.map(item => item.id)
);

// 6. Пустой результат поиска
assert.equal(filterAndSortPatients(items, { query: 'несуществующий пациент' }).length, 0);

// 7. Пустой список не ломает статистику
assert.deepEqual(patientStats([]), {
  total: 0,
  active: 0,
  discharged: 0,
  avgHours: 0,
  minHours: 0,
  maxHours: 0,
});

// 8. Статистика сходится по количеству
const stats = patientStats(items);
assert.equal(stats.total, items.length);
assert.equal(stats.active + stats.discharged, items.length);

// 9. Проверка вводимых данных
assert.equal(validatePatient({ title: ' ', subject: 'Терапия', priority: 1, estimatedHours: 5 }).length > 0, true);
assert.equal(validatePatient({ title: 'Тест', subject: 'Терапия', priority: 4, estimatedHours: 5 }).length > 0, true);
assert.equal(validatePatient({ title: 'Тест', subject: 'Терапия', priority: 2, estimatedHours: 0 }).length > 0, true);
assert.equal(validatePatient({ title: 'Тест', subject: 'Терапия', priority: 2, estimatedHours: 5 }), '');

// 10. Пять режимов сортировки объявлены
assert.equal(SORT_OPTIONS.length, 5);

// 11. Добавление пациента: уникальный id и корректная запись
const created = makePatient({ title: '  Иванов Иван Иванович  ', subject: 'Терапевтическое отделение', priority: '2', estimatedHours: '9', completed: false }, items);
assert.equal(created.id, getNextPatientId(items));
assert.equal(new Set([...items.map(item => item.id), created.id]).size, items.length + 1);
assert.equal(created.title, 'Иванов Иван Иванович');
assert.equal(created.priority, 2);
assert.equal(created.estimatedHours, 9);
assert.equal(created.completed, false);
assert.equal(validatePatient({ title: 'Иванов Иван Иванович', subject: 'Терапия', priority: 2, estimatedHours: 9 }), '');
assert.equal(getNextPatientId([]), 1);

console.log('PASS: 11 групп проверок логики фильтрации, сортировки, статистики и добавления пациентов');
