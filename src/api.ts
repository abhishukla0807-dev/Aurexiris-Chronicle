const BASE_URL = import.meta.env.VITE_API_URL || '';

const getHeaders = (isJson = true): HeadersInit => {
    const token = localStorage.getItem('admin_passkey');
    return {
        ...(isJson ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
};

export const api = {
    get: async (path: string) => {
        const res = await fetch(`${BASE_URL}${path}`, { headers: getHeaders(false) });
        if (!res.ok) throw new Error(`GET ${path} failed: ${res.status}`);
        return res.json();
    },

    post: async (path: string, body: unknown) => {
        const res = await fetch(`${BASE_URL}${path}`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(body),
        });
        if (!res.ok) throw new Error(`POST ${path} failed: ${res.status}`);
        return res.json();
    },

    put: async (path: string, body: unknown) => {
        const res = await fetch(`${BASE_URL}${path}`, {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify(body),
        });
        if (!res.ok) throw new Error(`PUT ${path} failed: ${res.status}`);
        return res.json();
    },

    delete: async (path: string) => {
        const res = await fetch(`${BASE_URL}${path}`, {
            method: 'DELETE',
            headers: getHeaders(false),
        });
        if (!res.ok) throw new Error(`DELETE ${path} failed: ${res.status}`);
        return res.json();
    },
};