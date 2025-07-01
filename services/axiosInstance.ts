import { preFix } from '@/utils/preFix';
import axios from 'axios';
import { parseCookies, setCookie } from 'nookies';

// Create an Axios instance with default settings
const axiosInstance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000', // API base URL from environment variables
    timeout: 180000, // Timeout set to 3 minutes (180,000 ms)
    headers: {
        'Content-Type': 'application/json', // Default content type
    },
    withCredentials: true,
});

// Request Interceptor
axiosInstance.interceptors.request.use(
    (config) => {
        // Retrieve the token from cookies
        const cookies = parseCookies();
        const token = cookies.cms_token;

        if (token) {
            // Add the token to the Authorization header
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        // Handle errors in the request configuration
        console.log('Request Error:', error);
        return Promise.reject(error);
    }
);

// Response Interceptor
axiosInstance.interceptors.response.use(
    async (response) => {
        // Extract Authorization header
        const authHeader = response.headers['authorization'];
        if (authHeader && authHeader.startsWith('Bearer ')) {
            const token = authHeader.split('Bearer ')[1];
            if (token) {
                // Save the token in cookies
                setCookie(null, 'cms_token', token, {
                    maxAge: 60 * 60 * 24, // 1 day in seconds
                    path: '/', // Make cookie available application-wide
                });

                console.log('Token saved to cookies:', token);
            }
        }

        if (response.status === 201) {
            fetch(process.env.NEXT_PUBLIC_BASE_URL + '/api/v1/portal/cms/users/refresh-token', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            const bearer_token = response.headers['authorization']?.split('Bearer ')[1];
            if (bearer_token) {
                setCookie(null, 'cms_token', bearer_token, {
                    maxAge: 60 * 60 * 24,
                    path: '/',
                });
            }

            const config = response.config;
            return axiosInstance(config);
        }

        return response;
    },
    (error) => {
        console.log('Response Error:', error.response?.data);
        if (error.response?.status === 401) {
            console.warn('Unauthorized! Redirecting to login...');
            window.location.href = preFix+'/auth/login';
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;
