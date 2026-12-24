// Use the local service during development and a same-origin proxy in production.
const fallback = import.meta.env.DEV ? 'http://localhost:5000' : '';
export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || fallback).replace(/\/+$/, '');
