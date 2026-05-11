import { API, getEl } from '../../utils/api.js';
import { state, showApp } from './../../../app.js';
export async function login() {
    const email = getEl('loginEmail').value.trim();
    const password = getEl('loginPassword').value.trim();
    const res = await fetch(`${API}/users`);
    const data = await res.json();
    const users = Array.isArray(data) ? data : data.data || [];
    const user = users.find(u => u.email === email && u.password === password && u.isActive);
    if (!user) {
        alert('Credenziali non valide');
        return;
    }
    localStorage.setItem('loggedUser', JSON.stringify(user));
    state.loggedUser = user;
    showApp();
}
