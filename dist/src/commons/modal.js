import { getEl } from '../utils/api.js';
import { state } from '../../app.js';
export function openModal(item = null) {
    getEl('modal').style.display = 'flex';
    ['posts', 'comments', 'users'].forEach((f) => {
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
            window.m_authorId.value = post.authorId || '';
        }
        // ... rest of item mapping logic for comments and users
    }
    else {
        state.editId = null;
        document.querySelectorAll('.modal-content input, .modal-content textarea').forEach((i) => (i.value = ''));
    }
}
export function closeModal() {
    getEl('modal').style.display = 'none';
}
