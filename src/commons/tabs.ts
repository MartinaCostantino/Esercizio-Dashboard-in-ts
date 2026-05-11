import { state, fetchData } from '../app.js'
import { Section } from '../types/base.type';
import { User } from '../types/user.type';
import { API, getEl } from '../utils/api.js';


// Opzioni del filtro utenti basandosi sulla cache o sulla API

// export async function loadUsersFilter(): Promise<void> {
//   const res = await fetch(`${API}/users`);
//   const data = await res.json();

//   const list: User[] = Array.isArray(data) ? data : data.data || [];
//   state.usersCache = list;

//   const select = getEl<HTMLSelectElement>('userFilter');
//   if (select) {
//     select.innerHTML =
//       '<option value="">Tutti utenti</option>' +
//       list.map((u) => {
//       const idAttr = String(u.id); 
//       return `<option value="${idAttr}">${u.username}</option>`;
//       }).join('');
//   }
// }
export async function loadUsersFilter(): Promise<void> {
  const res = await fetch(`${API}/users`);
  const data = await res.json();

  const list: User[] = Array.isArray(data) ? data : data.data || [];
  state.usersCache = list;

  const select = getEl<HTMLSelectElement>('userFilter');

  if (select) {
    const selectedValue: string = select.value;

    select.innerHTML =
      '<option value="">Tutti utenti</option>' +
      list
        .map((u: User) => {
          const idAttr: string = String(u.id);
          return `<option value="${idAttr}">${u.username}</option>`;
        })
        .join('');

    select.value = selectedValue;
  }
}


  // Cambia la sezione visualizzata (Post, Commenti, Utenti, Ruoli)

export async function loadSection(s: Section): Promise<void> {
  state.current = s;
  state.isTrash = false;
  state.page = 1;
 

  await loadUsersFilter();
  fetchData();
}


//  Visualizza gli elementi eliminati 
 
export async function loadTrash(): Promise<void> {
  state.isTrash = true;
  state.page = 1;

  await loadUsersFilter();
  fetchData();
}


//  Ritorna il valore selezionato nel filtro utenti

export function getUserFilterValue(): string {
  return getEl<HTMLSelectElement>('userFilter').value;
}
