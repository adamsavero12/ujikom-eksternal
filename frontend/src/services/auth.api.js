import api from './api';

export const loginUser = (data) => api.post('/auth/login', data);

export const registerUser = (data) => api.post('/users', data);