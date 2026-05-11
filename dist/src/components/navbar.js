import { state } from '../../app.js';
import { getEl } from '../utils/api.js';
export function updateNavbar() {
    if (state.loggedUser) {
        getEl('loggedUsername').innerText = state.loggedUser.username;
    }
}
export function logout() {
    localStorage.removeItem('loggedUser');
    location.reload();
}
