import axios from 'axios';
import { notification } from 'antd';

const api = axios.create({
    baseURL: '/api', // In docker, we usually use proxy or just /api
    timeout: 10000,
});

// Request interceptor for JWT
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

// Response interceptor for error handling
api.interceptors.response.use((response) => {
    return response;
}, (error) => {
    const message = error.response?.data?.message || '请求失败，请稍后重试';
    notification.error({
        message: '错误',
        description: message,
        placement: 'topRight',
    });

    if (error.response?.status === 401) {
        // Handle unauthorized (redirect to login or clear store)
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        if (window.location.pathname !== '/login') {
            window.location.href = '/login';
        }
    }

    return Promise.reject(error);
});

export default api;
