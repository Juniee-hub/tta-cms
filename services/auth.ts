import { LoginRequest } from '@/types/parameters';
import axiosInstance from './axiosInstance';
import { setCookie } from 'nookies';
import { useApi } from './apiService';

interface LoginResponse {
    isSuccess: string;
    token: string;
    message: string;
}

export const useApiAuth = () => {
    const { postData } = useApi();
    const postLogin = async (credentials: LoginRequest): Promise<LoginResponse> => {
        return await postData<LoginResponse>('/api/v1/portal/cms/users/login', credentials);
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
