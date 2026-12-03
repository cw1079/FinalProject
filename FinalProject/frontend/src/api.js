/**
 * API service layer for communicating with the backend.
 * Uses the fetch API with credentials to support session-based authentication.
 */
const BASE = import.meta.env.VITE_API_BASE || '/api';

/**
 * Shared request helper to handle fetch options, JSON serialization, and error handling.
 */
async function request(path, {method = 'GET', body, headers = {} } = {}) {
    const opts = {method, credentials: 'include', headers: {...headers} };
    if(body !== undefined){
        opts.headers['Content-Type'] = 'application/json';
        opts.body = JSON.stringify(body);
    }

    const res = await fetch(`${BASE}${path}`, opts);
    let data = null;
    const text = await res.text();
    
    // Attempt to parse JSON response, otherwise return raw text
    if (text) {
        try {
            data = JSON.parse(text); 
        } catch { 
            data = {raw: text};
        }
    }
    
    if (!res.ok){
        const err = new Error((data && data.error) || `Request failed (${res.status})`);
        err.status = res.status;
        err.data = data;
        throw err;
    }
    return data;
}

/**
 * Exported API methods for all frontend features.
 */
export const api = {
    // Auth endpoints
    register: (payload) => request('/auth/register', {method: 'POST', body: payload }),
    login: (payload) => request('/auth/login', {method: 'POST', body: payload }),
    logout: () => request('/auth/logout', {method: 'POST'}),
    me: () => request('/auth/me'),

    // Activity endpoints
    categories: () => request('/categories'),
    activities: () => request('/activities'),
    activity: (id) => request(`/activities/${encodeURIComponent(id)}`),
    recommend: (prefs) => request('/recommend', {method: 'POST', body: prefs}),

    // Favorites endpoints
    favorites: () => request('/favorites'),
    addFavorite: (id) => request(`/favorites/${id}`, {method: 'POST'}),
    removeFavorite: (id) => request(`/favorites/${id}`, {method: 'DELETE'}),

    // User profile endpoints
    updateProfile: (payload) => request('/profile', {method: 'PUT', body: payload}),
};