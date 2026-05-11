import { state, fetchData } from '../app.js'
import { getEl } from '../utils/api.js';

export function updatePaginationState(): void {
  getEl<HTMLButtonElement>('firstBtn').disabled = state.page <= 1;
  getEl<HTMLButtonElement>('prevBtn').disabled = state.page <= 1;
  getEl<HTMLButtonElement>('nextBtn').disabled = state.page >= state.totalPages;
  getEl<HTMLButtonElement>('lastBtn').disabled = state.page >= state.totalPages;
  getEl('pageInfo').innerText = `${state.page}/${state.totalPages}`;
}

export function changePage(dir: number): void {
  state.page += dir;
  if (state.page < 1) state.page = 1;
  if (state.page > state.totalPages) state.page = state.totalPages;
  fetchData();
}

export function goToPage(page: number): void {
  if (page >= 1 && page <= state.totalPages) {
    state.page = page;
    fetchData();
  }
}

export function goToLast(): void {
  state.page = state.totalPages;
  fetchData();
}