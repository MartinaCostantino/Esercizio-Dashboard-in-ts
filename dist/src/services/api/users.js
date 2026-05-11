import { API } from '../../utils/api.js';
export const UsersService = {
    /**
     * Recupera gli utenti paginati (per la tabella utenti)
     */
    async getAll(isActive, page, limit) {
        return fetch(`${API}/users?_page=${page}&_per_page=${limit}&isActive=${isActive}`);
    },
    /**
     * Recupera la lista completa degli utenti (per cache e filtri dropdown)
     */
    async getAllRaw() {
        return fetch(`${API}/users`);
    },
    /**
     * Ricerca utenti
     */
    async search(isActive) {
        return fetch(`${API}/users?isActive=${isActive}`);
    },
    /**
     * Crea un nuovo utente
     */
    async create(payload) {
        return fetch(`${API}/users`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
    },
    /**
     * Aggiorna dati utente
     */
    async update(id, payload) {
        return fetch(`${API}/users/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
    }
};
