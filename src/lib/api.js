const TOKEN_KEY = 'kj-admin-token';

export const session = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: token => localStorage.setItem(TOKEN_KEY, token),
  clear: () => localStorage.removeItem(TOKEN_KEY)
};

export class ApiError extends Error {
  constructor(status, body) {
    super(body?.error || `HTTP ${status}`);
    this.status = status;
    this.body = body;
  }
}

async function request(path, { method = 'GET', body } = {}) {
  const headers = {};
  const token = session.get();
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  const res = await fetch(path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && token) {
    session.clear();
    window.dispatchEvent(new Event('kj-logout'));
  }
  if (!res.ok) throw new ApiError(res.status, data);
  return data;
}

function uploadFiles(files, onProgress) {
  return new Promise((resolve, reject) => {
    const form = new FormData();
    [...files].forEach(file => form.append('files', file));
    const xhr = new XMLHttpRequest();
    xhr.open('POST', '/api/media');
    xhr.setRequestHeader('Authorization', `Bearer ${session.get()}`);
    xhr.upload.onprogress = event => event.lengthComputable && onProgress?.(event.loaded / event.total);
    xhr.onload = () => {
      const data = JSON.parse(xhr.responseText || '{}');
      xhr.status < 300 ? resolve(data) : reject(new ApiError(xhr.status, data));
    };
    xhr.onerror = () => reject(new ApiError(0, { error: 'network' }));
    xhr.send(form);
  });
}

export const api = {
  login: password => request('/api/auth/login', { method: 'POST', body: { password } }),
  me: () => request('/api/auth/me'),
  content: () => request('/api/content'),
  saveContent: content => request('/api/content', { method: 'PUT', body: content }),
  resetContent: () => request('/api/content', { method: 'DELETE' }),
  media: () => request('/api/media'),
  upload: uploadFiles,
  deleteMedia: name => request(`/api/media/${encodeURIComponent(name)}`, { method: 'DELETE' }),
  enquiries: () => request('/api/enquiries'),
  sendEnquiry: entry => request('/api/enquiries', { method: 'POST', body: entry }),
  updateEnquiry: (id, patch) => request(`/api/enquiries/${id}`, { method: 'PATCH', body: patch }),
  deleteEnquiry: id => request(`/api/enquiries/${id}`, { method: 'DELETE' })
};
