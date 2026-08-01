import api from './api';

export const getMyWorkoutPlans = () => api.get('/coach/workout-plans');
export const getWorkoutPlanDetail = (id) => api.get(`/coach/workout-plans/${id}`);
export const createWorkoutPlan = (data) => api.post('/coach/workout-plans', data);
export const deleteWorkoutPlan = (id) => api.delete(`/coach/workout-plans/${id}`);
export const addExercise = (planId, data) => api.post(`/coach/workout-plans/${planId}/exercises`, data);
export const deleteExercise = (exerciseId) => api.delete(`/coach/workout-plans/exercises/${exerciseId}`);