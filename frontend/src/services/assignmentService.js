import api from './api';

export const getClientAssignments = (clientId) => api.get(`/coach/assignments/clients/${clientId}`);
export const assignWorkoutPlan = (clientId, workoutPlanId) =>
  api.post(`/coach/assignments/clients/${clientId}/workout`, { workoutPlanId });
export const assignMealPlan = (clientId, mealPlanId) =>
  api.post(`/coach/assignments/clients/${clientId}/meal`, { mealPlanId });
export const unassignWorkoutPlan = (assignmentId) => api.delete(`/coach/assignments/workout/${assignmentId}`);
export const unassignMealPlan = (assignmentId) => api.delete(`/coach/assignments/meal/${assignmentId}`);