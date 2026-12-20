import React, { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import ActionButton from '../components/ActionButton';
import Screen from '../components/Screen';
import { validatePatient } from '../utils/patients';

export default function DetailsScreen({ route, navigation, patients, onSave, saving, saveError }) {
  const patient = patients.find(item => item.id === route.params?.id);

  if (!patient) {
    return (
      <Screen style={styles.center}>
        <Text>Пациент не найден.</Text>
        <ActionButton label="Назад" onPress={() => navigation.goBack()} />
      </Screen>
    );
  }

  return (
    <PatientForm
      key={patient.id}
      patient={patient}
      navigation={navigation}
      onSave={onSave}
      saving={saving}
      saveError={saveError}
    />
  );
}

function PatientForm({ patient, navigation, onSave, saving, saveError }) {
  const [title, setTitle] = useState(patient.title);
  const [subject, setSubject] = useState(patient.subject);
  const [priority, setPriority] = useState(String(patient.priority));
  const [hours, setHours] = useState(String(patient.estimatedHours));
  const [completed, setCompleted] = useState(patient.completed);
  const [formError, setFormError] = useState('');
  const [saved, setSaved] = useState(false);

  async function handleSave() {
    const clean = {
      title: title.trim(),
      subject: subject.trim(),
      priority: Number(priority),
      estimatedHours: Number(hours),
    };
    const error = validatePatient(clean);
    if (error) {
      setFormError(error);
      setSaved(false);
      return;
    }
    setFormError('');
    const ok = await onSave(patient.id, { ...clean, completed });
    if (ok) setSaved(true);
  }

  const message = formError || saveError || (saved ? 'Изменения сохранены.' : '');

  return (
    <Screen>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.wrap} keyboardShouldPersistTaps="handled">
        <Text style={styles.kicker}>КАРТОЧКА ПАЦИЕНТА №{patient.id}</Text>
        <Text style={styles.heading}>Редактирование</Text>

        <Text style={styles.label}>ФИО пациента</Text>
        <TextInput
          style={styles.input}
          value={title}
          editable={!saving}
          onChangeText={value => { setTitle(value); setSaved(false); }}
        />

        <Text style={styles.label}>Отделение</Text>
        <TextInput style={styles.input} value={subject} editable={!saving} onChangeText={setSubject} />

        <Text style={styles.label}>Приоритет (1–3)</Text>
        <TextInput
          style={styles.input}
          value={priority}
          editable={!saving}
          keyboardType="number-pad"
          onChangeText={setPriority}
        />

        <Text style={styles.label}>Срок лечения, дней</Text>
        <TextInput
          style={styles.input}
          value={hours}
          editable={!saving}
          keyboardType="number-pad"
          onChangeText={setHours}
        />

        <View style={styles.switchRow}>
          <Text style={styles.label}>Пациент выписан</Text>
          <Switch
            value={completed}
            disabled={saving}
            onValueChange={setCompleted}
            trackColor={{ true: '#5eead4' }}
            thumbColor={completed ? '#0f766e' : '#cbd5e1'}
          />
        </View>

        {!!message && <Text style={formError || saveError ? styles.error : styles.success}>{message}</Text>}

        <ActionButton label="Сохранить изменения" onPress={handleSave} disabled={saving} />
        <ActionButton label="Назад" onPress={() => navigation.goBack()} disabled={saving} secondary />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  wrap: { padding: 20, paddingBottom: 40 },
  center: { justifyContent: 'center', padding: 24 },
  kicker: { color: '#0f766e', fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  heading: { color: '#12312e', fontSize: 28, fontWeight: '900', marginBottom: 18, marginTop: 4 },
  label: { color: '#334155', fontWeight: '700', marginBottom: 6, marginTop: 10 },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 10, padding: 12, fontSize: 16 },
  switchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 },
  error: { color: '#b42318', fontWeight: '600', marginTop: 14 },
  success: { color: '#0f766e', fontWeight: '700', marginTop: 14 },
});