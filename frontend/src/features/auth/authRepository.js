import api from '../../config/api.config';

export const loginAPI = async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
}

export const registerAPI = async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
}

export const profileAPI = async () => {
    const response = await api.get('/auth/profile');
    return response.data;
}