import api from './api';

export const getMyProfile = () => api.get('/client/profile');
export const getMyAssignedPlans = () => api.get('/client/assigned-plans');
export const getMyWorkoutPlanDetail = (planId) => api.get(`/client/workout-plans/${planId}`);
export const getMyMealPlanDetail = (planId) => api.get(`/client/meal-plans/${planId}`);
export const getMyProgress = () => api.get('/client/progress');
export const logProgress = (data) => api.post('/client/progress', data);
export const getMyAppointmentsAsClient = () => api.get('/client/appointments');
export const bookAppointment = (data) => api.post('/client/appointments', data);
export const cancelMyAppointment = (id) => api.patch(`/client/appointments/${id}/cancel`);
export const getMyConversationAsClient = () => api.get('/client/messages');
export const sendMessageToCoach = (messageText) => api.post('/client/messages', { messageText });