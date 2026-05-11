import { getEl } from '../utils/api.js';
import { state } from '../../app.js';
import { formatDate } from '../helpers/date.js';
export function formatValue(key, value) {
    if (key === 'createdAt')
        return formatDate(value);
    if (key === 'isActive')
        return value ? '🟢 Attivo' : '🔴 Eliminato';
    if (key === 'content') {
        return `<span style="white-space: normal; display: block; max-width: 600px;">${value}</span>`;
    }
    return String(value);
}
export function renderTable(data) {
    const thead = getEl('thead');
    const tbody = getEl('tbody');
    const titleEl = getEl('title');
    titleEl.innerText = (state.isTrash ? 'CESTINO ' : '') + state.current.toUpperCase();
    thead.innerHTML = '';
    tbody.innerHTML = '';
    if (!data.length) {
        tbody.innerHTML = '<tr><td colspan="100%">NESSUN RISULTATO</td></tr>';
        return;
    }
    const columnsMap = {
        posts: ['id', 'title', 'content', 'authorId', 'isActive', 'createdAt'],
        comments: ['id', 'postId', 'userId', 'body', 'isActive'],
        users: ['id', 'username', 'email', 'roleId', 'isActive'],
        roles: ['id', 'name', 'isActive']
    };
    const headers = columnsMap[state.current];
    thead.innerHTML = '<tr>' + headers.map((h) => `<th>${h.toUpperCase()}</th>`).join('') + '<th>AZIONI</th></tr>';
    data.forEach((item) => {
        const tr = document.createElement('tr');
        const actions = state.isTrash
            ? `<button onclick="restoreItem('${item.id}')">Restore</button>`
            : `<button onclick='openModal(${JSON.stringify(item)})'>Edit</button>
         <button onclick="removeItem('${item.id}')">Delete</button>`;
        const getUsername = (id) => {
            const user = state.usersCache.find((u) => String(u.id) === String(id));
            return user ? user.username : id;
        };
        tr.innerHTML = headers.map((h) => {
            let value = item[h] ?? '';
            if (state.current === 'posts' && h === 'authorId')
                value = getUsername(item.authorId);
            if (state.current === 'comments' && h === 'userId')
                value = getUsername(item.userId);
            return `<td>${formatValue(h, value)}</td>`;
        }).join('') + `<td>${actions}</td>`;
        tbody.appendChild(tr);
    });
}
