import axios from 'axios';

// Define the Base API URL
// Can be later swapped for process.env or import.meta.env.VITE_API_BASE_URL
const API_BASE_URL = 'http://localhost:5000/api';

// Create a configured Axios instance
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Configure Request Interceptor
api.interceptors.request.use(
    (config) => {
        // Attempt to retrieve JWT token from localStorage
        const token = localStorage.getItem('token');

        // If token exists, attach it to the Authorization header securely
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        // Handle request formulation errors
        return Promise.reject(error);
    }
);

// Configure Response Interceptor (Optional but highly recommended)
api.interceptors.response.use(
    (response) => {
        // Return standard valid responses natively
        return response;
    },
    (error) => {
        // Example hook for catching 401 Unauthorized globally
        if (error.response && error.response.status === 401) {
            console.warn("Unauthorized API connection detected.");
            // In the future: localStorage.removeItem('token');
            // In the future: window.location.href = '/'; 
        }

        return Promise.reject(error);
    }
);

export default api;
