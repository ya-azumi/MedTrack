import { useState } from 'react';

export const ROLE_DOCTOR = 'doctor';
export const ROLE_REGISTRY = 'registry';

const USERS = {
  doctor: { password: 'doctor123', label: 'Врач', role: ROLE_DOCTOR },
  registry: { password: 'registry123', label: 'Регистратура', role: ROLE_REGISTRY },
};

export function useAuth() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');

  function login(loginValue, password) {
    const login = loginValue.trim().toLowerCase();
    const candidate = USERS[login];
    if (!candidate || candidate.password !== password) {
      setError('Неверный логин или пароль.');
      return false;
    }
    setError('');
    setUser({ login, role: candidate.label, roleKey: candidate.role });
    return true;
  }

  return { user, error, login, logout: () => setUser(null) };
}