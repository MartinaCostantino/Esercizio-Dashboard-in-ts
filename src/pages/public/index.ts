import { API, getEl } from '../../utils/api.js';
import { User } from '../../types/user.type.js';
import { state, showApp } from '../../app.js';

export async function login(): Promise<void> {
  const email = getEl<HTMLInputElement>('loginEmail').value.trim();
  const password = getEl<HTMLInputElement>('loginPassword').value.trim();

  const res = await fetch(`${API}/users`);
  const data = await res.json();
  const users: User[] = Array.isArray(data) ? data : data.data || [];

  const user = users.find(u => u.email === email && u.password === password && u.isActive);

  if (!user) {
    alert('Credenziali non valide');
    return;
  }

  localStorage.setItem('loggedUser', JSON.stringify(user));
  state.loggedUser = user;
  showApp();
}