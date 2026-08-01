import api from './api';

export const getAssignedClients = () => api.get('/coach/clients');
export const getCoachStats = () => api.get('/coach/stats');
export const getClientDetail = (clientId) => api.get(`/coach/clients/${clientId}`);