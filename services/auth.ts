import { LoginRequest, SearchRequest } from '@/types/parameters';
import { useApi } from './apiService';
import { AddInfoRequest, BizInfoRequest, BizInfoResponse, LoginResponse, Privacy } from '@/types/portals/types';

export const useApiAuth = () => {
    const { postData } = useApi();

    const postLogin = async (data: LoginRequest): Promise<LoginResponse> => {
        return postData<LoginResponse>('/api/v1/portal/users/login', data);
    };

    const postPrivacys = async (searchData: SearchRequest): Promise<Privacy[]> => {
        return postData<Privacy[]>('/api/v1/portal/privacys/get-privacys', searchData);
    };

    const postAddInfo = async (data: AddInfoRequest): Promise<void> => {
        return postData<void>('/api/v1/portal/users/create-add-info', data);
    };

    const postBizInfo = async (data: BizInfoRequest): Promise<BizInfoResponse> => {
        return postData<BizInfoResponse>('/api/v1/portal/externals/get-biz-info', data);
    };

    return {
        postLogin,
        postPrivacys,
        postAddInfo,
        postBizInfo,
    };
};
