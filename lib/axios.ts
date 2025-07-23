import axios from 'axios';

function getTokenFromCookie(): string | null {
    if (typeof document === 'undefined') return null;
    const match = document.cookie.match(/(?:^|; )cms_token=([^;]*)/);
    return match ? decodeURIComponent(match[1]) : null;
}

const api = axios.create({});

// 요청 인터셉터: Authorization 헤더만 자동 설정
api.interceptors.request.use((config) => {
    const token = getTokenFromCookie();
    if (token) {
        // @ts-ignore
        config.headers = {
            ...config.headers,
            Authorization: `Bearer ${token}`,
        };
    }
    return config;
});

export default api;
