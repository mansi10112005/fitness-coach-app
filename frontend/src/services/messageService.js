import api from './api';

export const getConversationsList = () => api.get('/coach/messages');
export const getConversation = (clientId) => api.get(`/coach/messages/${clientId}`);
export const sendMessage = (clientId, messageText) => api.post(`/coach/messages/${clientId}`, { messageText });