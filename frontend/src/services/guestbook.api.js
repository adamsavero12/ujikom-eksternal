import api from './api';

export const createMessage = (data) =>
    api.post('/guestbook', data);

export const getMyMessages = () =>
    api.get('/guestbook');