import client from './client';

export const projectApi = {
  getProjects: (page = 0, size = 10) =>
    client.get(`/api/projects?page=${page}&size=${size}`).then((r) => r.data),

  getProject: (id) =>
    client.get(`/api/projects/${id}`).then((r) => r.data),

  getAllProjectsForAdmin: (page = 0, size = 20) =>
    client.get(`/api/admin/projects?page=${page}&size=${size}`).then((r) => r.data),

  getProjectForAdmin: (id) =>
    client.get(`/api/admin/projects/${id}`).then((r) => r.data),

  createProject: (data) =>
    client.post('/api/admin/projects', data).then((r) => r.data),

  updateProject: (id, data) =>
    client.put(`/api/admin/projects/${id}`, data).then((r) => r.data),

  deleteProject: (id) =>
    client.delete(`/api/admin/projects/${id}`),
};