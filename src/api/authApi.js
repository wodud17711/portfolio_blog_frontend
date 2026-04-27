import client from './client';

export const authApi = {
  login: (username, password) =>
    client.post('/api/auth/login', { username, password }).then((r) => r.data),
};