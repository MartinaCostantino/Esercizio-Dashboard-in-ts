import { getEl } from '../utils/api.js';
import { state } from '../app.js';
export function closeModal() {
    getEl('modal').style.display = 'none';
}
export function openModal(item = null) {
    getEl('modal').style.display = 'flex';
    ['posts', 'comments', 'users', 'roles'].forEach((f) => {
        const el = document.getElementById('form-' + f);
        if (el)
            el.style.display = 'none';
    });
    const form = document.getElementById('form-' + state.current);
    if (form)
        form.style.display = 'flex';
    if (item) {
        state.editId = item.id;
        if (state.current === 'posts') {
            const post = item;
            window.m_title.value = post.title || '';
            window.m_content.value = post.content || '';
        }
        else if (state.current === 'comments') {
            const comment = item;
            window.m_comment_body.value = comment.body || '';
            window.m_comment_postId.value = comment.postId || '';
        }
        else if (state.current === 'users') {
            const user = item;
            window.m_user_name.value = user.username || '';
            window.m_user_email.value = user.email || '';
            window.m_user_role.value = user.roleId || '';
        }
        else if (state.current === 'roles') {
            const role = item;
            window.m_role_name.value = role.name || '';
            window.m_role_id.value = role.id || '';
        }
    }
    else {
        state.editId = null;
        // Reset di tutti i campi input e textarea nel modal
        document.querySelectorAll('.modal-content input, .modal-content textarea, .modal-content select').forEach((i) => (i.value = ''));
    }
}
