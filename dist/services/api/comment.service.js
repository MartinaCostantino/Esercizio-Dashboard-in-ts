import { API } from '../../utils/api.js';
export const CommentsService = {
    // Recupera i commenti paginati
    async getAll(isActive, page, limit) {
        return fetch(`${API}/comments?_page=${page}&_per_page=${limit}&isActive=${isActive}`);
    },
    // Recupera tutti i commenti per la ricerca 
    async search(isActive) {
        return fetch(`${API}/comments?isActive=${isActive}`);
    },
    //  Crea nuovo commento
    async create(payload) {
        return fetch(`${API}/comments`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
    },
    // Aggiorna commento esistente o ripristina
    async update(id, payload) {
        return fetch(`${API}/comments/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
    }
};
