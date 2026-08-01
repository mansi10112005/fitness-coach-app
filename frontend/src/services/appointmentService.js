import api from './api';

export const getMyAppointments = () => api.get('/coach/appointments');
export const createAppointment = (data) => api.post('/coach/appointments', data);
export const updateAppointmentStatus = (id, status) => api.patch(`/coach/appointments/${id}/status`, { status });
export const deleteAppointment = (id) => api.delete(`/coach/appointments/${id}`);