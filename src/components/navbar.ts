import { state } from '../app.js'
import { getEl } from '../utils/api.js';

export function updateNavbar(): void {
  if (state.loggedUser) {
    getEl('loggedUsername').innerText = state.loggedUser.username;
  }
}

export function logout(): void {
  localStorage.removeItem('loggedUser');
  location.reload();
}