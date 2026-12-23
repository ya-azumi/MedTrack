export const STATUS_LABELS = { completed: 'Выписан', active: 'На лечении' };
export const SORT_OPTIONS = [
  { value: 'original', label: 'Исходный порядок' },
  { value: 'titleAsc', label: 'По ФИО от А до Я' },
  { value: 'titleDesc', label: 'По ФИО от Я до А' },
  { value: 'hoursAsc', label: 'По сроку лечения ↑' },
  { value: 'hoursDesc', label: 'По сроку лечения ↓' },
];

export function getCategories(items) {
  return [...new Set(items.map(item => item.subject))].sort((a, b) => a.localeCompare(b, 'ru'));
}

export function filterAndSortPatients(items, { query = '', category = 'Все отделения', status = 'Все', sort = 'original' } = {}) {
  const normalized = query.trim().toLocaleLowerCase('ru');
  const filtered = items.filter(item => {
    const matchesQuery = !normalized || `${item.title} ${item.subject}`.toLocaleLowerCase('ru').includes(normalized);
    const matchesCategory = category === 'Все отделения' || item.subject === category;
    const matchesStatus = status === 'Все' || (status === 'На лечении' ? !item.completed : item.completed);
    return matchesQuery && matchesCategory && matchesStatus;
  });
  if (sort === 'original') return filtered;
  return [...filtered].sort((a, b) => {
    if (sort === 'titleAsc') return a.title.localeCompare(b.title, 'ru');
    if (sort === 'titleDesc') return b.title.localeCompare(a.title, 'ru');
    if (sort === 'hoursAsc') return a.estimatedHours - b.estimatedHours;
    return b.estimatedHours - a.estimatedHours;
  });
}

export function validatePatient({ title, subject, priority, estimatedHours }) {
  if (!title?.trim()) return 'Укажите ФИО пациента.';
  if (!subject?.trim()) return 'Укажите отделение.';
  if (![1, 2, 3].includes(Number(priority))) return 'Приоритет должен быть от 1 до 3.';
  if (!(Number(estimatedHours) > 0)) return 'Срок лечения должен быть больше нуля.';
  return '';
}

export function getNextPatientId(items) {
  return items.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;
}

export function makePatient(input, items) {
  return {
    id: getNextPatientId(items),
    title: String(input.title || '').trim(),
    subject: String(input.subject || '').trim(),
    priority: Number(input.priority),
    estimatedHours: Number(input.estimatedHours),
    completed: !!input.completed,
  };
}

export function patientStats(items) {
  if (!items.length) return { total: 0, active: 0, discharged: 0, avgHours: 0, minHours: 0, maxHours: 0 };
  const hours = items.map(item => Number(item.estimatedHours));
  return {
    total: items.length,
    active: items.filter(item => !item.completed).length,
    discharged: items.filter(item => item.completed).length,
    avgHours: Math.round(hours.reduce((sum, value) => sum + value, 0) / hours.length * 10) / 10,
    minHours: Math.min(...hours),
    maxHours: Math.max(...hours),
  };
}
