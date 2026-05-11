import { getEl } from './utils/api.js';
// Services
import { PostsService } from './services/api/posts.service.js';
import { CommentsService } from './services/api/comment.service.js';
import { UsersService } from './services/api/users.js';
import { RolesService } from './services/api/roles.service.js';
// Commons
import { renderTable } from './commons/table.js';
import { openModal, closeModal } from './commons/modal.js';
import { saveItem, removeItem, restoreItem } from './commons/form.js';
import { loadSection, loadTrash, getUserFilterValue } from './commons/tabs.js';
import { changePage, goToPage, goToLast, updatePaginationState } from './commons/pagination.js';
// Components & Pages
import { logout } from './components/navbar.js';
import { login } from './pages/public/index.js';
//  STATO GLOBALE DELL'APPLICAZIONE 
export const state = {
    current: 'posts',
    page: 1,
    limit: 5,
    isTrash: false,
    totalPages: 1,
    editId: null,
    usersCache: [],
    loggedUser: null
};
//  UTILITIES INTERNE 
function getSearch() {
    return getEl('search').value.trim();
}
async function ensureUsersLoaded() {
    if (state.usersCache.length > 0)
        return;
    const res = await UsersService.getAllRaw();
    const data = await res.json();
    state.usersCache = Array.isArray(data) ? data : data.data || [];
}
//  LOGICA DI FETCHING PRINCIPALE 
export async function fetchData() {
    await ensureUsersLoaded();
    const searchVal = getSearch();
    let data = [];
    let res;
    //  Fetch dei dati (Ricerca o Paginazione)
    if (searchVal) {
        if (state.current === 'posts')
            res = await PostsService.search(searchVal, !state.isTrash);
        else if (state.current === 'comments')
            res = await CommentsService.search(!state.isTrash);
        else if (state.current === 'roles')
            res = await RolesService.search(!state.isTrash);
        else
            res = await UsersService.search(!state.isTrash);
        const json = await res.json();
        const list = Array.isArray(json) ? json : json.data || [];
        data = list.filter((item) => Object.values(item).some((v) => String(v).toLowerCase().includes(searchVal.toLowerCase())));
        state.totalPages = 1;
        state.page = 1;
    }
    else {
        // Caricamento standard paginato
        if (state.current === 'posts')
            res = await PostsService.getAll(!state.isTrash, state.page, state.limit);
        else if (state.current === 'comments')
            res = await CommentsService.getAll(!state.isTrash, state.page, state.limit);
        else if (state.current === 'roles')
            res = await RolesService.getAll(!state.isTrash, state.page, state.limit);
        else
            res = await UsersService.getAll(!state.isTrash, state.page, state.limit);
        const json = await res.json();
        if (Array.isArray(json)) {
            data = json;
            const total = res.headers.get('X-Total-Count');
            state.totalPages = total ? Math.ceil(Number(total) / state.limit) : 1;
        }
        else {
            data = json.data || [];
            state.totalPages = json.pages || 1;
        }
    }
    //  Filtro Utente (AuthorId / UserId / Id)
    const uid = getUserFilterValue();
    if (uid) {
        data = data.filter((i) => {
            switch (state.current) {
                case 'posts':
                    return String(i.authorId) === uid;
                case 'comments':
                    return String(i.userId) === uid;
                case 'users':
                    return String(i.id) === uid;
                case 'roles':
                    return true;
                default:
                    return true;
            }
        });
    }
    //  Render
    renderTable(data);
    updatePaginationState();
}
//  GESTIONE AUTH & UI 
export function showApp() {
    getEl('loginScreen').style.display = 'none';
    getEl('app').style.display = 'flex';
    const raw = localStorage.getItem('loggedUser');
    state.loggedUser = raw ? JSON.parse(raw) : null;
    if (state.loggedUser) {
        getEl('loggedUsername').innerText = state.loggedUser.username;
    }
    loadSection('posts');
}
function checkAuth() {
    const user = localStorage.getItem('loggedUser');
    if (user) {
        showApp();
    }
    else {
        getEl('loginScreen').style.display = 'flex';
        getEl('app').style.display = 'none';
    }
}
//  INITIALIZATION & BINDING GLOBALE 
window.changeLimit = () => {
    state.limit = Number(getEl('limitSelect').value);
    state.page = 1;
    fetchData();
};
window.fetchData = fetchData;
window.login = login;
window.logout = logout;
window.loadSection = loadSection;
window.loadTrash = loadTrash;
window.openModal = openModal;
window.closeModal = closeModal;
window.saveItem = saveItem;
window.removeItem = removeItem;
window.restoreItem = restoreItem;
window.changePage = changePage;
window.goToPage = goToPage;
window.goToLast = goToLast;
// Avvio applicazione
checkAuth();
