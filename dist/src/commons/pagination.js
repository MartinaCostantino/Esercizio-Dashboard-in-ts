import { state, fetchData } from '../../app.js';
import { getEl } from '../utils/api.js';
export function updatePaginationState() {
    getEl('firstBtn').disabled = state.page <= 1;
    getEl('prevBtn').disabled = state.page <= 1;
    getEl('nextBtn').disabled = state.page >= state.totalPages;
    getEl('lastBtn').disabled = state.page >= state.totalPages;
    getEl('pageInfo').innerText = `${state.page}/${state.totalPages}`;
}
export function changePage(dir) {
    state.page += dir;
    if (state.page < 1)
        state.page = 1;
    if (state.page > state.totalPages)
        state.page = state.totalPages;
    fetchData();
}
export function goToPage(page) {
    if (page >= 1 && page <= state.totalPages) {
        state.page = page;
        fetchData();
    }
}
export function goToLast() {
    state.page = state.totalPages;
    fetchData();
}
