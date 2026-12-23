import React, { useMemo, useState } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import PatientCard from '../components/PatientCard';
import Screen from '../components/Screen';
import { filterAndSortPatients, getCategories, SORT_OPTIONS, patientStats } from '../utils/patients';

export default function HomeScreen({ navigation, patients, user, savePatients, saving, saveError, onLogout }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Все отделения');
  const [status, setStatus] = useState('Все');
  const [sort, setSort] = useState('original');

  const categories = useMemo(() => ['Все отделения', ...getCategories(patients)], [patients]);
  const visible = useMemo(
    () => filterAndSortPatients(patients, { query, category, status, sort }),
    [patients, query, category, status, sort]
  );
  const stats = useMemo(() => patientStats(patients), [patients]);

  function reset() {
    setQuery('');
    setCategory('Все отделения');
    setStatus('Все');
    setSort('original');
  }

  async function toggle(id) {
    await savePatients(patients.map(item => (item.id === id ? { ...item, completed: !item.completed } : item)));
  }

  async function remove(id) {
    await savePatients(patients.filter(item => item.id !== id));
  }

  const header = (
    <>
      <View style={styles.top}>
        <View>
          <Text style={styles.kicker}>БОЛЬНИЦА · {user.role.toUpperCase()}</Text>
          <Text style={styles.heading}>Реестр пациентов</Text>
        </View>
        <View style={styles.topActions}>
          <Text onPress={() => navigation.navigate('Stats')} style={styles.statsLink}>Статистика</Text>
          {user.roleKey === 'registry' && (
            <Text onPress={() => navigation.navigate('AddPatient')} style={styles.addLink}>+ Новый пациент</Text>
          )}
          <Text onPress={onLogout} style={styles.logout}>Выйти</Text>
        </View>
      </View>

      <View style={styles.metrics}>
        <Metric value={stats.total} label="всего" />
        <Metric value={stats.active} label="на лечении" />
        <Metric value={stats.avgHours} label="ср. дней" />
      </View>

      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Поиск по ФИО или отделению"
        placeholderTextColor="#94a3b8"
        style={styles.search}
      />

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        {categories.map(item => (
          <Chip
            key={item}
            label={item.replace(' отделение', '')}
            active={category === item}
            onPress={() => setCategory(item)}
          />
        ))}
      </ScrollView>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        <Chip label="Все статусы" active={status === 'Все'} onPress={() => setStatus('Все')} />
        <Chip label="На лечении" active={status === 'На лечении'} onPress={() => setStatus('На лечении')} />
        <Chip label="Выписаны" active={status === 'Выписан'} onPress={() => setStatus('Выписан')} />
      </ScrollView>

      <View style={styles.sortRow}>
        <Text style={styles.counter}>Найдено: {visible.length} из {patients.length}</Text>
        <Text onPress={reset} style={styles.reset}>Сбросить</Text>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        {SORT_OPTIONS.map(item => (
          <Chip
            key={item.value}
            label={item.label}
            active={sort === item.value}
            onPress={() => setSort(item.value)}
            small
          />
        ))}
      </ScrollView>

      {!!saveError && <Text style={styles.error}>{saveError}</Text>}
    </>
  );

  return (
    <Screen>
      <FlatList
        style={styles.list}
        data={visible}
        keyExtractor={item => String(item.id)}
        contentContainerStyle={styles.content}
        ListHeaderComponent={header}
        renderItem={({ item }) => (
          <PatientCard
            patient={item}
            disabled={saving}
            onPress={() => navigation.navigate('Details', { id: item.id })}
            onToggle={() => toggle(item.id)}
            onDelete={() => remove(item.id)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>{patients.length ? 'Ничего не найдено' : 'Список пуст'}</Text>
        }
      />
    </Screen>
  );
}

function Metric({ value, label }) {
  return (
    <View style={styles.metric}>
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricLabel}>{label}</Text>
    </View>
  );
}

function Chip({ label, active, onPress, small }) {
  return (
    <Text onPress={onPress} style={[styles.chip, active && styles.chipActive, small && styles.chipSmall]}>
      {label}
    </Text>
  );
}

const styles = StyleSheet.create({
  list: { flex: 1 },
  content: { padding: 18, paddingBottom: 30 },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 },
  topActions: { alignItems: 'flex-end', gap: 10 },
  statsLink: { color: '#0f766e', fontWeight: '800' },
  addLink: { color: '#0f766e', fontWeight: '800', backgroundColor: '#ccfbf1', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10, overflow: 'hidden' },
  kicker: { fontSize: 10, letterSpacing: 1.2, color: '#0f766e', fontWeight: '800' },
  heading: { color: '#12312e', fontSize: 27, fontWeight: '900', marginTop: 4 },
  logout: { color: '#64748b', fontWeight: '700' },
  metrics: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  metric: { backgroundColor: '#fff', flex: 1, padding: 13, borderRadius: 13, borderWidth: 1, borderColor: '#dbe5e1' },
  metricValue: { fontSize: 23, fontWeight: '900', color: '#0f766e' },
  metricLabel: { fontSize: 11, color: '#64748b', marginTop: 2 },
  search: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 11, padding: 13, fontSize: 15, marginBottom: 11 },
  chips: { gap: 7, paddingBottom: 8 },
  chip: { backgroundColor: '#e2e8f0', color: '#475569', borderRadius: 18, paddingVertical: 8, paddingHorizontal: 12, overflow: 'hidden', fontWeight: '700', fontSize: 12, marginRight: 7 },
  chipActive: { backgroundColor: '#0f766e', color: '#fff' },
  chipSmall: { paddingVertical: 6, fontSize: 11 },
  sortRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 12 },
  counter: { color: '#334155', fontWeight: '800' },
  reset: { color: '#0f766e', fontWeight: '800' },
  error: { color: '#b42318', marginVertical: 8 },
  empty: { backgroundColor: '#fff', borderRadius: 14, padding: 24, textAlign: 'center', color: '#64748b', marginTop: 12 },
});