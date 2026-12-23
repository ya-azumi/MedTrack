import 'react-native-gesture-handler';
import React from 'react';
import { ActivityIndicator, Button, Platform, StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useAuth } from './src/hooks/useAuth';
import { usePatients } from './src/hooks/usePatients';
import LoginScreen from './src/screens/LoginScreen';
import HomeScreen from './src/screens/HomeScreen';
import DetailsScreen from './src/screens/DetailsScreen';
import StatsScreen from './src/screens/StatsScreen';
import AddPatientScreen from './src/screens/AddPatientScreen';
import { makePatient } from './src/utils/patients';

const Stack = createStackNavigator();

// На web стек-навигатор растягивает экран по высоте содержимого и рассчитывает,
// что прокручивать будет document.body. Expo её отключает (body { overflow: hidden }),
// поэтому список обрезался. Ограничиваем экран окном, чтобы прокрутка шла внутри списка.
const webScreenStyle = Platform.OS === 'web' ? { height: '100%', minHeight: 0, overflow: 'hidden' } : null;

export default function App() {
  const auth = useAuth();
  const storage = usePatients();

  if (!auth.user) {
    return <LoginScreen onLogin={auth.login} error={auth.error} />;
  }

  if (storage.patients === null) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color="#0f766e" />
        <Text style={styles.loadingText}>{storage.loadError || 'Загрузка списка пациентов…'}</Text>
        {!!storage.loadError && <Button title="Повторить" onPress={storage.loadPatients} />}
      </View>
    );
  }

  function updatePatient(id, changes) {
    return storage.savePatients(
      storage.patients.map(item => (item.id === id ? { ...item, ...changes } : item))
    );
  }

  function addPatient(fields) {
    // Добавлять пациентов может только регистратура.
    if (auth.user.roleKey !== 'registry') return Promise.resolve(false);
    const next = makePatient(fields, storage.patients);
    return storage.savePatients([...storage.patients, next]);
  }

  return (
    <GestureHandlerRootView style={styles.root}>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: '#f0fdfa' },
            headerTintColor: '#12312e',
            headerTitleStyle: { fontWeight: '800' },
          }}
        >
          <Stack.Screen name="Home" options={{ title: 'MedTrack' }}>
            {props => (
              <HomeScreen
                {...props}
                patients={storage.patients}
                user={auth.user}
                savePatients={storage.savePatients}
                saving={storage.saving}
                saveError={storage.saveError}
                onLogout={auth.logout}
              />
            )}
          </Stack.Screen>
          <Stack.Screen
            name="Details"
            options={{
              title: 'Карточка пациента',
              // В браузере жест не нужен, а включённый свайп вешает на экран
              // touch-action: none и мешает прокрутке касаниями.
              gestureEnabled: Platform.OS !== 'web',
              gestureDirection: 'horizontal',
            }}
          >
            {props => (
              <DetailsScreen
                {...props}
                patients={storage.patients}
                onSave={updatePatient}
                saving={storage.saving}
                saveError={storage.saveError}
              />
            )}
          </Stack.Screen>
          {auth.user.roleKey === 'registry' && (
            <Stack.Screen
              name="AddPatient"
              options={{
                title: 'Новый пациент',
                gestureEnabled: Platform.OS !== 'web',
                gestureDirection: 'horizontal',
              }}
            >
              {props => (
                <AddPatientScreen
                  {...props}
                  patients={storage.patients}
                  onAdd={addPatient}
                  saving={storage.saving}
                  saveError={storage.saveError}
                />
              )}
            </Stack.Screen>
          )}
          <Stack.Screen name="Stats" options={{ title: 'Статистика' }}>
            {props => <StatsScreen {...props} patients={storage.patients} />}
          </Stack.Screen>
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    padding: 24,
    backgroundColor: '#f0fdfa',
  },
  loadingText: { color: '#334155', textAlign: 'center' },
});