import API from '../api_access/api';

const AuthService = {
    // Register a new user
    register: (userData) => {
        return API.post('/auth/register', userData);
    },

    // Login user
    login: (credentials) => {
        return API.post('/auth/login', credentials);
    },

    // Store auth data
    setAuthData: (userData, token) => {
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('token', token);
    },

    // Get stored user data
    getAuthData: () => {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    },

    // Get stored token
    getToken: () => {
        return localStorage.getItem('token');
    },

    // Clear auth data (for logout)
    clearAuthData: () => {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
    }
};

export default AuthService; 