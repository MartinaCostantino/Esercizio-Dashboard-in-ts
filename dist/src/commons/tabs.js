import { state, fetchData } from '../../app.js';
import { API, getEl } from '../utils/api.js';
/**
 * Carica le opzioni del filtro utenti basandosi sulla cache o sulla API
 */
export async function loadUsersFilter() {
    const res = await fetch(`${API}/users`);
    const data = await res.json();
    const list = Array.isArray(data) ? data : data.data || [];
    state.usersCache = list;
    const select = getEl('userFilter');
    if (select) {
        select.innerHTML =
            '<option value="">Tutti utenti</option>' +
                list.map((u) => `<option value="${u.id}">${u.username}</option>`).join('');
    }
}
/**
 * Cambia la sezione visualizzata (Post, Commenti, Utenti, Ruoli)
 */
export async function loadSection(s) {
    state.current = s;
    state.isTrash = false;
    state.page = 1;
    await loadUsersFilter();
    fetchData();
}
/**
 * Visualizza gli elementi eliminati (Cestino)
 */
export async function loadTrash() {
    state.isTrash = true;
    state.page = 1;
    await loadUsersFilter();
    fetchData();
}
/**
 * Ritorna il valore selezionato nel filtro utenti
 */
export function getUserFilterValue() {
    return getEl('userFilter').value;
}
