import { useCallback, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import initialData from '../../data/data.json';

export const STORAGE_KEY = 'practice:hospital-patients:v1';

export function usePatients() {
  const [patients, setPatients] = useState(null);
  const [loadError, setLoadError] = useState('');
  const [saveError, setSaveError] = useState('');
  const [saving, setSaving] = useState(false);

  const loadPatients = useCallback(async () => {
    try {
      setLoadError('');
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      const value = raw === null ? initialData : JSON.parse(raw);
      if (!Array.isArray(value)) throw new Error('Ожидался массив пациентов.');
      setPatients(value);
    } catch (error) {
      setLoadError('Не удалось загрузить список пациентов.');
    }
  }, []);

  useEffect(() => { loadPatients(); }, [loadPatients]);

  const savePatients = useCallback(async nextPatients => {
    setSaving(true); setSaveError('');
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextPatients));
      setPatients(nextPatients);
      return true;
    } catch (error) {
      setSaveError('Не удалось сохранить изменения. Попробуйте ещё раз.');
      return false;
    } finally { setSaving(false); }
  }, []);

  return { patients, loadError, loadPatients, savePatients, saving, saveError };
}
