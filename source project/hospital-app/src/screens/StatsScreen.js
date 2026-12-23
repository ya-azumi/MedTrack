import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Screen from '../components/Screen';
import { patientStats } from '../utils/patients';

export default function StatsScreen({ patients }) {
  const stats = useMemo(() => patientStats(patients), [patients]);

  return (
    <Screen>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.wrap}>
        <Text style={styles.kicker}>АНАЛИТИКА</Text>
        <Text style={styles.heading}>Сводка по реестру</Text>
        <Text style={styles.note}>Показатели рассчитаны по текущему локальному списку пациентов.</Text>

        <View style={styles.grid}>
          <Card value={stats.total} label="Всего пациентов" />
          <Card value={stats.active} label="На лечении" />
          <Card value={stats.discharged} label="Выписано" />
          <Card value={`${stats.avgHours} дн.`} label="Средний срок" />
          <Card value={`${stats.minHours} дн.`} label="Минимальный срок" />
          <Card value={`${stats.maxHours} дн.`} label="Максимальный срок" />
        </View>

        <View style={styles.panel}>
          <Text style={styles.panelTitle}>Распределение по статусу</Text>
          <Bar label="На лечении" value={stats.active} total={stats.total} color="#0f766e" />
          <Bar label="Выписаны" value={stats.discharged} total={stats.total} color="#94a3b8" />
        </View>
      </ScrollView>
    </Screen>
  );
}

function Card({ value, label }) {
  return (
    <View style={styles.card}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

function Bar({ label, value, total, color }) {
  const width = total ? `${Math.max(4, (value / total) * 100)}%` : '4%';
  return (
    <View style={styles.barWrap}>
      <View style={styles.barLabel}>
        <Text style={styles.barText}>{label}</Text>
        <Text style={styles.barText}>{value}</Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width, backgroundColor: color }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  wrap: { padding: 20, paddingBottom: 40 },
  kicker: { color: '#0f766e', fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  heading: { color: '#12312e', fontSize: 28, fontWeight: '900', marginTop: 4 },
  note: { color: '#64748b', marginTop: 8, lineHeight: 20 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 22 },
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 15, width: '31%', minWidth: 105, borderWidth: 1, borderColor: '#dbe5e1' },
  value: { color: '#0f766e', fontSize: 21, fontWeight: '900' },
  label: { color: '#64748b', fontSize: 11, marginTop: 5 },
  panel: { backgroundColor: '#fff', borderRadius: 16, padding: 18, marginTop: 14, borderWidth: 1, borderColor: '#dbe5e1' },
  panelTitle: { color: '#12312e', fontSize: 16, fontWeight: '800', marginBottom: 16 },
  barWrap: { marginBottom: 14 },
  barLabel: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  barText: { color: '#334155' },
  track: { height: 10, backgroundColor: '#e2e8f0', borderRadius: 8, overflow: 'hidden' },
  fill: { height: 10, borderRadius: 8 },
});