import { getEl } from '../utils/api.js';
import { Entity, Section } from '../types/base.type.js';
import { Post } from '../types/post.type.js';
import { Comment } from '../types/comment.type.js';
import { User } from '../types/user.type.js';
import { state } from '../app.js';
import { Role } from '../types/role.type.js';


export function closeModal(): void {
  getEl('modal').style.display = 'none';
}

export function openModal(item: Entity | null = null): void {
  getEl('modal').style.display = 'flex';

  ['posts', 'comments', 'users', 'roles'].forEach((f) => {
    const el = document.getElementById('form-' + f);
    if (el) el.style.display = 'none';
  });

  const form = document.getElementById('form-' + state.current);
  if (form) form.style.display = 'flex';

  if (item) {
    state.editId = item.id;

    if (state.current === 'posts') {
      const post = item as Post;
      (window as any).m_title.value = post.title || '';
      (window as any).m_content.value = post.content || '';
    } 
    else if (state.current === 'comments') {
      const comment = item as Comment;
      (window as any).m_comment_body.value = comment.body || '';
      (window as any).m_comment_postId.value = comment.postId || '';
    } 
    else if (state.current === 'users') {
      const user = item as User;
      (window as any).m_user_name.value = user.username || '';
      (window as any).m_user_email.value = user.email || '';
      (window as any).m_user_role.value = user.roleId || '';
    }
    else if (state.current === 'roles') {
      const role = item as Role;
      (window as any).m_role_name.value = role.name || '';
      (window as any).m_role_id.value = role.id || '';
    }

  } else {
    state.editId = null;
    // Reset di tutti i campi input e textarea nel modal
    document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
      '.modal-content input, .modal-content textarea, .modal-content select'
    ).forEach((i) => (i.value = ''));
  }
}