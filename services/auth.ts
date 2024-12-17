import { LoginRequest } from '@/types/parameters';
import axiosInstance from './axiosInstance';
import { setCookie } from 'nookies';

interface LoginResponse {
    isSuccess: string;
    token: string;
}

export const useApiAuth = () => {
    const postLogin = async (credentials: LoginRequest): Promise<boolean> => {
        try {
            const response = await axiosInstance.post<LoginResponse>('/api/v1/portal/cms/users/login', credentials);

            // Check if login is successful
            if (response.data.isSuccess === 'Y') {
                setCookie(null, 'token', response.data.token, {
                    maxAge: 60 * 60 * 24, // 1 day in seconds
                    path: '/', // Available throughout the app
                });
                return true;
            } else {
                console.error('Login failed:', response.data);
                return false;
            }
        } catch (error) {
            console.error('Error during login:', error);
            return false;
        }
    };

    // const postPrivacys = async (searchData: SearchRequest): Promise<Privacy[]> => {
    //     return postData<Privacy[]>('/api/v1/portal/privacys/get-privacys', searchData);
    // };

    // const postAddInfo = async (data: AddInfoRequest): Promise<void> => {
    //     return postData<void>('/api/v1/portal/users/create-add-info', data);
    // };

    // const postBizInfo = async (data: BizInfoRequest): Promise<BizInfoResponse> => {
    //     return postData<BizInfoResponse>('/api/v1/portal/externals/get-biz-info', data);
    // };

    return {
        postLogin,
        // postPrivacys,
        // postAddInfo,
        // postBizInfo,
    };
};
