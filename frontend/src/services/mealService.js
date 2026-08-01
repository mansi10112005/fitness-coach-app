import api from './api';

export const getMyMealPlans = () => api.get('/coach/meal-plans');
export const getMealPlanDetail = (id) => api.get(`/coach/meal-plans/${id}`);
export const createMealPlan = (data) => api.post('/coach/meal-plans', data);
export const deleteMealPlan = (id) => api.delete(`/coach/meal-plans/${id}`);
export const addMeal = (planId, data) => api.post(`/coach/meal-plans/${planId}/meals`, data);
export const deleteMeal = (mealId) => api.delete(`/coach/meal-plans/meals/${mealId}`);