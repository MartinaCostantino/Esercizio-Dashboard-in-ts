import { API } from '../../utils/api.js';
export const RolesService = {
    // Recupera i ruoli paginati
    async getAll(isActive, page, limit) {
        return fetch(`${API}/roles?_page=${page}&_per_page=${limit}&isActive=${isActive}`);
    },
    // Recupera tutti i ruoli per la ricerca o filtri
    async search(isActive) {
        return fetch(`${API}/roles?isActive=${isActive}`);
    },
    // Crea un nuovo ruolo
    async create(payload) {
        return fetch(`${API}/roles`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
    },
    // Aggiorna un ruolo esistente (es. permessi, nome) o lo disabilita/ripristina
    async update(id, payload) {
        return fetch(`${API}/roles/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
    },
    //  Elimina definitivamente un ruolo
    async delete(id) {
        return fetch(`${API}/roles/${id}`, {
            method: 'DELETE'
        });
    }
};
