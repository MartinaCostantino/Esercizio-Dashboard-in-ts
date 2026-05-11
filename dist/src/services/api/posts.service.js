import { API } from '../../utils/api.js';
export const PostsService = {
    async getAll(isActive, page, limit) {
        return fetch(`${API}/posts?_page=${page}&_per_page=${limit}&isActive=${isActive}`);
    },
    async search(query, isActive) {
        return fetch(`${API}/posts?isActive=${isActive}`);
    }
};
