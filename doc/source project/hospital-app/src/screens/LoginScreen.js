import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import ActionButton from '../components/ActionButton';
import Screen from '../components/Screen';

export default function LoginScreen({ onLogin, error }) {
  const [login, setLogin] = useState('doctor');
  const [password, setPassword] = useState('doctor123');

  return (
    <Screen>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.flex}
      >
        <ScrollView contentContainerStyle={styles.wrap} keyboardShouldPersistTaps="handled">
          <View style={styles.logo}>
            <Text style={styles.cross}>+</Text>
          </View>
          <Text style={styles.title}>MedTrack</Text>
          <Text style={styles.subtitle}>Учёт пациентов больницы</Text>

          <View style={styles.form}>
            <Text style={styles.label}>Логин</Text>
            <TextInput
              style={styles.input}
              value={login}
              onChangeText={setLogin}
              autoCapitalize="none"
              placeholder="doctor или registry"
            />

            <Text style={styles.label}>Пароль</Text>
            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              placeholder="Пароль"
            />

            <Text style={styles.hint}>Демо-доступ: doctor / doctor123</Text>
            {!!error && <Text style={styles.error}>{error}</Text>}

            <ActionButton label="Войти в систему" onPress={() => onLogin(login, password)} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  wrap: { flexGrow: 1, justifyContent: 'center', padding: 28 },
  logo: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: '#0f766e',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  cross: { color: '#fff', fontSize: 44, lineHeight: 48, fontWeight: '300' },
  title: { fontSize: 34, fontWeight: '900', color: '#12312e' },
  subtitle: { color: '#64748b', fontSize: 16, marginTop: 4, marginBottom: 34 },
  form: { backgroundColor: '#fff', borderRadius: 18, padding: 20, borderWidth: 1, borderColor: '#dbe5e1' },
  label: { color: '#334155', fontWeight: '700', marginBottom: 6, marginTop: 8 },
  input: { borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 10, padding: 12, fontSize: 16 },
  hint: { color: '#64748b', fontSize: 12, marginTop: 8 },
  error: { color: '#b42318', marginTop: 10, fontWeight: '600' },
});