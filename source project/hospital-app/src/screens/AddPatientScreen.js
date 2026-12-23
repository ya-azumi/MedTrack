import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import ActionButton from '../components/ActionButton';
import Screen from '../components/Screen';
import { getCategories, validatePatient } from '../utils/patients';

export default function AddPatientScreen({ navigation, patients, onAdd, saving, saveError }) {
  const categories = useMemo(() => getCategories(patients), [patients]);
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState(categories[0] || '');
  const [priority, setPriority] = useState('2');
  const [hours, setHours] = useState('');
  const [completed, setCompleted] = useState(false);
  const [formError, setFormError] = useState('');

  async function handleAdd() {
    const clean = {
      title: title.trim(),
      subject: subject.trim(),
      priority: Number(priority),
      estimatedHours: Number(hours),
    };
    const error = validatePatient(clean);
    if (error) {
      setFormError(error);
      return;
    }
    setFormError('');
    const ok = await onAdd({ ...clean, completed });
    if (ok) navigation.goBack();
  }

  const message = formError || saveError;

  return (
    <Screen>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.wrap} keyboardShouldPersistTaps="handled">
        <Text style={styles.kicker}>РЕГИСТРАТУРА</Text>
        <Text style={styles.heading}>Новый пациент</Text>

        <Text style={styles.label}>ФИО пациента *</Text>
        <TextInput
          style={styles.input}
          value={title}
          editable={!saving}
          placeholder="Например, Иванов Иван Иванович"
          placeholderTextColor="#94a3b8"
          onChangeText={setTitle}
        />

        <Text style={styles.label}>Отделение *</Text>
        <View style={styles.chips}>
          {categories.map(item => (
            <Text
              key={item}
              onPress={() => !saving && setSubject(item)}
              style={[styles.chip, subject === item && styles.chipActive]}
            >
              {item.replace(' отделение', '')}
            </Text>
          ))}
        </View>
        <TextInput
          style={styles.input}
          value={subject}
          editable={!saving}
          placeholder="Или введите отделение вручную"
          placeholderTextColor="#94a3b8"
          onChangeText={setSubject}
        />

        <Text style={styles.label}>Приоритет (1–3) *</Text>
        <TextInput
          style={styles.input}
          value={priority}
          editable={!saving}
          keyboardType="number-pad"
          onChangeText={setPriority}
        />

        <Text style={styles.label}>Плановый срок лечения, дней *</Text>
        <TextInput
          style={styles.input}
          value={hours}
          editable={!saving}
          keyboardType="number-pad"
          placeholder="Например, 10"
          placeholderTextColor="#94a3b8"
          onChangeText={setHours}
        />

        <View style={styles.switchRow}>
          <Text style={styles.label}>Сразу выписан</Text>
          <Switch
            value={completed}
            disabled={saving}
            onValueChange={setCompleted}
            trackColor={{ true: '#5eead4' }}
            thumbColor={completed ? '#0f766e' : '#cbd5e1'}
          />
        </View>

        {!!message && <Text style={styles.error}>{message}</Text>}

        <ActionButton label="Добавить пациента" onPress={handleAdd} disabled={saving} />
        <ActionButton label="Отмена" onPress={() => navigation.goBack()} disabled={saving} secondary />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  wrap: { padding: 20, paddingBottom: 40 },
  kicker: { color: '#0f766e', fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  heading: { color: '#12312e', fontSize: 28, fontWeight: '900', marginBottom: 14, marginTop: 4 },
  label: { color: '#334155', fontWeight: '700', marginBottom: 6, marginTop: 10 },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 10, padding: 12, fontSize: 16 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 8 },
  chip: { backgroundColor: '#e2e8f0', color: '#475569', borderRadius: 16, paddingVertical: 7, paddingHorizontal: 11, overflow: 'hidden', fontWeight: '700', fontSize: 12, marginRight: 6, marginBottom: 6 },
  chipActive: { backgroundColor: '#0f766e', color: '#fff' },
  switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 },
  error: { color: '#b42318', fontWeight: '600', marginTop: 14 },
});