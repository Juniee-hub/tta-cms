import axios from 'axios';
import { setCookie } from 'nookies';

function getTokenFromCookie(): string | null {
    if (typeof document === 'undefined') return null;
    const match = document.cookie.match(/(?:^|; )cms_token=([^;]*)/);
    return match ? decodeURIComponent(match[1]) : null;
}

const api = axios.create({
    headers: {
        common: {
            'Content-Type': 'application/json;charset=UTF-8',
        },
    },
});

// 요청 인터셉터: Authorization 헤더만 자동 설정
api.interceptors.request.use((config) => {
    const token = getTokenFromCookie();
    if (token) {
        // AxiosHeaders의 set 메서드 사용 (기존 헤더 보존)
        if (config.headers) {
            config.headers.set('Authorization', `Bearer ${token}`);
        }
    }

    // FormData인 경우 Content-Type을 제거하여 axios가 자동으로 multipart/form-data + boundary 설정
    if (config.data instanceof FormData) {
        if (config.headers) {
            config.headers.delete('Content-Type');
        }
    }

    return config;
});

// 응답 인터셉터: 토큰 재발급 처리 (status 201)
api.interceptors.response.use(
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
            }
        }

        // 토큰 재발급 응답 처리 (status 201)
        // 주의: 201은 정상 응답일 수도 있으므로, 재시도하지 않고 원래 응답을 반환
        // refresh-token이 필요한 경우는 별도로 처리해야 함
        if (response.status === 201) {
            const bearer_token = response.headers['authorization']?.split('Bearer ')[1];
            if (bearer_token) {
                setCookie(null, 'cms_token', bearer_token, {
                    maxAge: 60 * 60 * 24,
                    path: '/',
                });
            }
            // 원래 응답 반환 (재시도하지 않음)
            return response;
        }

        return response;
    },
    (error) => {
        console.log('Response Error:', error.response?.data);
        if (error.response?.status === 401) {
            console.warn('Unauthorized! Redirecting to login...');
            window.location.href = '/cms/auth/login';
        }
        return Promise.reject(error);
    }
);

export default api;
