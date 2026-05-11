import { API } from './utils/api';

import { UsersService } from './services/api/users.service';

import { User } from './types/user.type';
import { Post } from './types/post.type';
import { Comment } from './types/comment.type';

type Section = 'posts' | 'comments' | 'users' | 'roles';

let current: Section = 'posts';
let page = 1;
let limit = 5;
let isTrash = false;
let totalPages = 1;

let editId: string | number | null = null;
let usersCache: User[] = [];
let loggedUser: User | null = null;


//UTILS DOM

const $ = <T extends HTMLElement>(id: string): T =>
  document.getElementById(id) as T;


//    AUTH

function getLoggedUser(): User | null {
  const raw = localStorage.getItem('loggedUser');
  return raw ? JSON.parse(raw) : null;
}

function saveLoggedUser(user: User): void {
  localStorage.setItem('loggedUser', JSON.stringify(user));
  loggedUser = user;
}

function logout(): void {
  localStorage.removeItem('loggedUser');
  location.reload();
}

async function login(): Promise<void> {
  const email = ($('loginEmail') as HTMLInputElement).value;
  const password = ($('loginPassword') as HTMLInputElement).value;

  const res = await fetch(`${API}/users`);
  const users: User[] = await res.json();

  const user = users.find(
    u => u.email === email && u.password === password && u.isActive
  );

  if (!user) {
    alert('Credenziali errate');
    return;
  }

  saveLoggedUser(user);
  checkAuth();
}

//    AUTH CHECK

function checkAuth(): void {
  loggedUser = getLoggedUser();

  if (loggedUser) {
    $('loginScreen').style.display = 'none';
    $('app').style.display = 'block';
    $('loggedUsername').innerText = loggedUser.username;

    loadSection('posts');
  } else {
    $('loginScreen').style.display = 'block';
    $('app').style.display = 'none';
  }
}

//    NAVIGATION

function loadSection(section: Section): void {
  current = section;
  isTrash = false;
  page = 1;

  fetchData();
}

function loadTrash(): void {
  isTrash = true;
  page = 1;

  fetchData();
}

//    PAGINATION

function changePage(dir: number): void {
  page += dir;

  if (page < 1) page = 1;
  if (page > totalPages) page = totalPages;

  fetchData();
}

function goToPage(p: number): void {
  page = p;
  fetchData();
}

function goToLast(): void {
  page = totalPages;
  fetchData();
}

function changeLimit(): void {
  limit = Number(($('limitSelect') as HTMLSelectElement).value);
  page = 1;
  fetchData();
}

//    USERS FILTER

async function loadUsersFilter(): Promise<void> {
  const res = await fetch(`${API}/users`);
  const data = await res.json();

  usersCache = Array.isArray(data) ? data : data.data || [];

  const select = $('userFilter') as HTMLSelectElement;

  select.innerHTML =
    `<option value="">Tutti utenti</option>` +
    usersCache.map(u =>
      `<option value="${u.id}">${u.username}</option>`
    ).join('');
}

function getUserFilter(): string {
  return ($('userFilter') as HTMLSelectElement).value;
}


//    FETCH DATA

async function fetchData(): Promise<void> {
  await loadUsersFilter();

  const search = ($('search') as HTMLInputElement).value.trim();

  let data: any[] = [];

  const res = await fetch(
    `${API}/${current}?_page=${page}&_per_page=${limit}&isActive=${!isTrash}`
  );

  const json = await res.json();

  data = Array.isArray(json) ? json : json.data || [];

  if (search) {
    data = data.filter(item =>
      Object.values(item).some(v =>
        String(v).toLowerCase().includes(search.toLowerCase())
      )
    );
    totalPages = 1;
  } else {
    totalPages = json.pages || 1;
  }

  const uid = getUserFilter();

  if (uid) {
    data = data.filter(i =>
      current === 'posts'
        ? String(i.authorId) === uid
        : current === 'comments'
        ? String(i.userId) === uid
        : String(i.id) === uid
    );
  }

  renderTable(data);

  $('pageInfo').innerText = `${page}/${totalPages}`;
}

//    TABLE RENDER

function renderTable(data: any[]): void {
  const thead = $('thead');
  const tbody = $('tbody');
  const title = $('title');

  title.innerText = (isTrash ? 'CESTINO ' : '') + current.toUpperCase();

  thead.innerHTML = '';
  tbody.innerHTML = '';

  if (!data.length) {
    tbody.innerHTML = `<tr><td colspan="100%">NESSUN RISULTATO</td></tr>`;
    return;
  }

  const columns: Record<string, string[]> = {
    posts: ['id', 'title', 'content', 'authorId', 'isActive', 'createdAt'],
    comments: ['id', 'postId', 'userId', 'body', 'isActive'],
    users: ['id', 'username', 'email', 'roleId', 'isActive'],
    roles: ['id', 'name', 'isActive']
  };

  const headers = columns[current];

  thead.innerHTML =
    `<tr>` +
    headers.map(h => `<th>${h.toUpperCase()}</th>`).join('') +
    `<th>AZIONI</th></tr>`;

  tbody.innerHTML = data.map(item => {
    const actions = isTrash
      ? `<button onclick="restoreItem(${item.id})">Restore</button>`
      : `
        <button onclick='openModal(${JSON.stringify(item)})'>Edit</button>
        <button onclick="removeItem(${item.id})">Delete</button>`;

    return `
      <tr>
        ${headers.map(h => `<td>${item[h] ?? ''}</td>`).join('')}
        <td>${actions}</td>
      </tr>
    `;
  }).join('');
}

//    MODAL

function openModal(item: any = null): void {
  $('modal').style.display = 'flex';

  ['posts', 'comments', 'users'].forEach(f => {
    const el = document.getElementById(`form-${f}`);
    if (el) el.style.display = 'none';
  });

  const form = document.getElementById(`form-${current}`);
  if (form) form.style.display = 'block';

  editId = item?.id ?? null;

  if (!item) return;

  (window as any).currentEdit = item;
}

function closeModal(): void {
  $('modal').style.display = 'none';
}

//    SAVE

async function saveItem(): Promise<void> {
  let payload: any = { isActive: true };

  if (current === 'posts') {
    payload.title = (window as any).m_title.value;
    payload.content = (window as any).m_content.value;
    payload.authorId = (window as any).m_authorId.value;
    payload.createdAt = new Date().toISOString();
  }

  if (current === 'comments') {
    payload.postId = (window as any).m_postId.value;
    payload.userId = (window as any).m_userId.value;
    payload.body = (window as any).m_body.value;
  }

  if (current === 'users') {
    payload.username = (window as any).m_username.value;
    payload.email = (window as any).m_email.value;
    payload.roleId = (window as any).m_roleId.value;
  }

  if (editId) {
    await fetch(`${API}/${current}/${editId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
  } else {
    payload.id = Date.now();

    await fetch(`${API}/${current}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
  }

  closeModal();
  fetchData();
}

//    DELETE / RESTORE

async function removeItem(id: number | string): Promise<void> {
  await fetch(`${API}/${current}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ isActive: false })
  });

  fetchData();
}

async function restoreItem(id: number | string): Promise<void> {
  await fetch(`${API}/${current}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ isActive: true })
  });

  fetchData();
}


//    EVENTS BINDING

function bindEvents(): void {
  $('loginBtn')?.addEventListener('click', login);

  $('logoutBtn')?.addEventListener('click', logout);

  $('searchBtn')?.addEventListener('click', fetchData);

  $('newBtn')?.addEventListener('click', () => openModal());

  $('saveBtn')?.addEventListener('click', saveItem);

  $('closeModalBtn')?.addEventListener('click', closeModal);

  $('firstBtn')?.addEventListener('click', () => goToPage(1));
  $('prevBtn')?.addEventListener('click', () => changePage(-1));
  $('nextBtn')?.addEventListener('click', () => changePage(1));
  $('lastBtn')?.addEventListener('click', goToLast);

  $('limitSelect')?.addEventListener('change', changeLimit);

  $('navPosts')?.addEventListener('click', () => loadSection('posts'));
  $('navComments')?.addEventListener('click', () => loadSection('comments'));
  $('navUsers')?.addEventListener('click', () => loadSection('users'));
  $('navRoles')?.addEventListener('click', () => loadSection('roles'));
  $('navTrash')?.addEventListener('click', loadTrash);
}

//    INIT

document.addEventListener('DOMContentLoaded', () => {
  bindEvents();
  checkAuth();
});