import { API } from '../utils/api.js';
import { state, fetchData } from '../app.js';
import { closeModal } from './modal.js';
export async function saveItem() {
    if (!state.loggedUser) {
        alert('Devi essere loggato');
        return;
    }
    let payload = { isActive: true };
    // Recupero dati in base alla sezione corrente
    if (state.current === 'posts') {
        payload.title = window.m_title.value;
        payload.content = window.m_content.value;
        payload.authorId = state.loggedUser.id;
        payload.createdAt = new Date().toISOString();
    }
    if (state.current === 'comments') {
        payload.postId = window.m_postId.value;
        payload.userId = state.loggedUser.id;
        payload.body = window.m_body.value;
    }
    if (state.current === 'users') {
        payload.username = window.m_username.value;
        payload.email = window.m_email.value;
        payload.roleId = window.m_roleId.value;
    }
    if (state.current === 'roles') {
        payload.name = window.m_role_name.value;
        payload.id = window.m_role_id.value;
    }
    if (state.editId) {
        // UPDATE
        await fetch(`${API}/${state.current}/${state.editId}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
    }
    else {
        // CREATE
        payload.id = Date.now();
        await fetch(`${API}/${state.current}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
    }
    closeModal();
    fetchData();
}
export async function removeItem(id) {
    if (!confirm('Eliminare elemento?'))
        return;
    await fetch(`${API}/${state.current}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: false })
    });
    fetchData();
}
export async function restoreItem(id) {
    if (!confirm('Ripristinare elemento?'))
        return;
    await fetch(`${API}/${state.current}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: true })
    });
    fetchData();
}
