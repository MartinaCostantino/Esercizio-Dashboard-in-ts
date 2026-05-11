import { API } from '../../utils/api.js';
import { User } from '../../types/user.type.js';

export const UsersService = {
  /**
   * Recupera gli utenti paginati (per la tabella utenti)
   */
  async getAll(isActive: boolean, page: number, limit: number) {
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
  async search(isActive: boolean) {
    return fetch(`${API}/users?isActive=${isActive}`);
  },

  /**
   * Crea un nuovo utente
   */
  async create(payload: Partial<User>) {
    return fetch(`${API}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
  },

  /**
   * Aggiorna dati utente
   */
  async update(id: string | number, payload: Partial<User>) {
    return fetch(`${API}/users/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
  }
};