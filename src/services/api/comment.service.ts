import { API } from '../../utils/api.js';
import { Comment } from '../../types/comment.type.js';

export const CommentsService = {
  
    // Recupera i commenti paginati
   
  async getAll(isActive: boolean, page: number, limit: number) {
    return fetch(`${API}/comments?_page=${page}&_per_page=${limit}&isActive=${isActive}`);
  },
    // Recupera tutti i commenti per la ricerca 
  
  async search(isActive: boolean) {
    return fetch(`${API}/comments?isActive=${isActive}`);
  },
    //  Crea nuovo commento
   
  async create(payload: Partial<Comment>) {
    return fetch(`${API}/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
  },
    // Aggiorna commento esistente o ripristina
   
  async update(id: string | number, payload: Partial<Comment>) {
    return fetch(`${API}/comments/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
  }
};