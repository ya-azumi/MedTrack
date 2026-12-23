-- Реестр пациентов с отделением и лечащим врачом
SELECT p.id, p.full_name AS patient, d.name AS department,
       dr.full_name AS doctor, p.diagnosis, p.status
FROM patients p
JOIN doctors dr ON dr.id = p.doctor_id
JOIN departments d ON d.id = dr.department_id
ORDER BY p.full_name;

-- Пациенты, находящиеся на лечении в выбранном отделении
SELECT p.full_name, p.diagnosis, dr.full_name AS doctor
FROM patients p
JOIN doctors dr ON dr.id = p.doctor_id
JOIN departments d ON d.id = dr.department_id
WHERE d.name = 'Терапевтическое отделение' AND p.status = 'На лечении';

-- Расписание приёмов на дату
SELECT a.appointment_at, a.room, p.full_name AS patient,
       dr.full_name AS doctor, d.name AS department
FROM appointments a
JOIN patients p ON p.id = a.patient_id
JOIN doctors dr ON dr.id = a.doctor_id
JOIN departments d ON d.id = dr.department_id
WHERE date(a.appointment_at) = '2025-03-20'
ORDER BY a.appointment_at;

-- Статистика по отделениям
SELECT d.name AS department, COUNT(p.id) AS patients_count,
       ROUND(AVG(julianday(COALESCE(p.discharge_date, '2025-03-20')) - julianday(p.admission_date)), 1) AS avg_days
FROM departments d
LEFT JOIN doctors dr ON dr.department_id = d.id
LEFT JOIN patients p ON p.doctor_id = dr.id
GROUP BY d.id, d.name
ORDER BY patients_count DESC;
