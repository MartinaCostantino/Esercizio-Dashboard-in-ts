import { API } from '../../utils/api.js';
import { Post } from '../../types/post.type.js';

export const PostsService = {
  async getAll(isActive: boolean, page: number, limit: number) {
    return fetch(`${API}/posts?_page=${page}&_per_page=${limit}&isActive=${isActive}`);
  },
  async search(query: string, isActive: boolean) {
    return fetch(`${API}/posts?isActive=${isActive}`);
  }
};