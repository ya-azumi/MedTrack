import { useState } from 'react';

const USERS = { doctor: { password: 'doctor123', label: 'Врач' }, registry: { password: 'registry123', label: 'Регистратура' } };
export function useAuth() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');
  function login(login, password) {
    const candidate = USERS[login.trim().toLowerCase()];
    if (!candidate || candidate.password !== password) { setError('Неверный логин или пароль.'); return false; }
    setError(''); setUser({ login: login.trim().toLowerCase(), role: candidate.label }); return true;
  }
  return { user, error, login, logout: () => setUser(null) };
}
