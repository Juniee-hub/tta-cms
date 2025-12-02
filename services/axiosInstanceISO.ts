import { preFix } from '@/utils/preFix';
import axios from 'axios';
import { parseCookies, setCookie } from 'nookies';

// ISO API 전용 Axios instance (8050 포트)
// 환경 변수가 8030으로 설정되어 있어도 8050을 강제로 사용
const baseUrl = 'http://211.253.241.175:8050';
// baseURL에 /api/v1/ISO/cms가 포함되어 있지 않으면 추가
const isoBaseUrl = baseUrl.includes('/api/v1/ISO/cms')
    ? baseUrl
    : `${baseUrl}/api/v1/ISO/cms`;

const axiosInstanceISO = axios.create({
    baseURL: isoBaseUrl, // ISO API base URL
    timeout: 180000, // Timeout set to 3 minutes (180,000 ms)
    headers: {
        'Content-Type': 'application/json', // Default content type
    },
    withCredentials: true,
});

// Request Interceptor
axiosInstanceISO.interceptors.request.use(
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
        console.log('ISO API Request Error:', error);
        return Promise.reject(error);
    }
);

// Response Interceptor
axiosInstanceISO.interceptors.response.use(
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
            const bearer_token = response.headers['authorization']?.split('Bearer ')[1];
            if (bearer_token) {
                setCookie(null, 'cms_token', bearer_token, {
                    maxAge: 60 * 60 * 24,
                    path: '/',
                });
            }

            const config = response.config;
            return axiosInstanceISO(config);
        }

        return response;
    },
    (error) => {
        console.log('ISO API Response Error:', error.response?.data);
        if (error.response?.status === 401) {
            console.warn('Unauthorized! Redirecting to login...');
            window.location.href = preFix + '/auth/login';
        }
        return Promise.reject(error);
    }
);

export default axiosInstanceISO;

