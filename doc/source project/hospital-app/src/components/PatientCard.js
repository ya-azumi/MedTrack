import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
export default function PatientCard({ patient, onPress, onDelete, onToggle, disabled }) {
  return <Pressable accessibilityRole="button" onPress={onPress} disabled={disabled} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
    <View style={styles.row}><Text style={styles.name}>{patient.title}</Text><Text style={[styles.status, patient.completed ? styles.discharged : styles.active]}>{patient.completed ? 'Выписан' : 'На лечении'}</Text></View>
    <Text style={styles.department}>{patient.subject}</Text><Text style={styles.meta}>Приоритет {patient.priority}  •  Срок лечения: {patient.estimatedHours} дн.</Text>
    <View style={styles.actions}><Text onPress={onToggle} style={styles.link}>{patient.completed ? 'Вернуть в лечение' : 'Выписать'}</Text><Text onPress={onDelete} style={styles.delete}>Удалить</Text></View>
  </Pressable>;
}
const styles = StyleSheet.create({ card: { backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 10, borderWidth: 1, borderColor: '#dbe5e1', shadowColor: '#082f49', shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 }, pressed: { opacity: 0.7 }, row: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }, name: { flex: 1, color: '#12312e', fontSize: 16, fontWeight: '800' }, status: { fontSize: 11, fontWeight: '800', paddingVertical: 5, paddingHorizontal: 8, borderRadius: 8 }, active: { backgroundColor: '#ccfbf1', color: '#115e59' }, discharged: { backgroundColor: '#e2e8f0', color: '#475569' }, department: { color: '#0f766e', fontWeight: '700', marginTop: 8 }, meta: { color: '#64748b', marginTop: 5, fontSize: 12 }, actions: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 }, link: { color: '#0f766e', fontWeight: '700' }, delete: { color: '#b42318', fontWeight: '700' } });
