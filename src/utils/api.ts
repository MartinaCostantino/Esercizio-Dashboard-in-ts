export const API: string = 'http://localhost:3000';

export const getEl = <T extends HTMLElement>(id: string): T =>
  document.getElementById(id) as T;