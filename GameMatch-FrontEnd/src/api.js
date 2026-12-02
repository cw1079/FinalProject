const BASE = import.meta.env.VITE_API_BASE || '/api';

async function request(path, {method = 'GET', body, headers = {} } = {}) {
    const opts = {method, credentials: 'include', headers: {...headers} };
    if(body !== undefined){
        opts.headers['Content-Type'] = 'application/json';
        opts.body = JSON.stringify(body);
    }

    const res = await fetch(`${BASE}${path}`, opts);
    let data = null;
    const text = await res.text();
    if (text) {try {data = JSON.parse(text); } catch { data = {raw: text};}}
    if (!res.ok){
        const err = new Error((data && data.error) || `Request failed (${res.status})`);
        err.status = res.status;
        err.data = data;
        throw err;
    }
    return data;
}

export const api = {
    register: (payload) => request('/auth/register', {method: 'POST', body: payload }),
    login: (payload) => request('/auth/login', {method: 'POST', body: payload }),
    logout: () => request('/auth/logout', {method: 'POST'}),
    me: () => request('/auth/me'),

    categories: () => request('/categories'),
    activities: () => request('/activities'),
    activity: (id) => request(`/activities/${encodeURIComponent(id)}`),
    recommend: (prefs) => request('/recommend', {method: 'POST', body: prefs}),

    favorites: () => request('/favorites'),
    addFavorite: (id) => request(`/favorites/${id}`, {method: 'POST'}),
    removeFavorite: (id) => request(`/favorites/${id}`, {method: 'DELETE'}),

    updateProfile: (payload) => request('/profile', {method: 'PUT', body: payload}),

};