import api from './api';

export const getDashboardStats = () => api.get('/admin/stats');
export const getAllCoaches = () => api.get('/admin/coaches');
export const approveCoach = (id) => api.patch(`/admin/coaches/${id}/approve`);
export const deleteCoach = (id) => api.delete(`/admin/coaches/${id}`);
export const getAllClients = () => api.get('/admin/clients');
export const getApprovedCoachesList = () => api.get('/admin/coaches/approved');
export const assignClientCoach = (id, coachId) => api.patch(`/admin/clients/${id}/assign-coach`, { coachId });
export const deleteClient = (id) => api.delete(`/admin/clients/${id}`);