import {
    BannerRequest,
    BannerRequestDTO,
    PopupRequestDTO,
    PopupSearchRequest,
    StdScheduleRequest,
    StdScheduleSiteRequest,
    StdSchedulesRequest,
    UpdateStdScheduleRequest,
    UpdateStdScheduleSiteRequest,
} from '@/types/parameters';
import { BannerResponse, PopupInfoResponse, StdScheduleResponse, StdScheduleSite, StdScheduleSiteResponse, StdSchedulesResponse, UserDetails } from '@/types/portals/types';
import { useApi } from './apiService';

export const useApiPortals = () => {
    const { postData } = useApi();

    //get-banners
    const postBanners = async (request: BannerRequest): Promise<BannerResponse> => {
        return postData<BannerResponse>('/api/v1/portal/cms/banners/get-banners', request);
    };

    //create-banners
    const postCreateBanner = async (file: File, reqDTO: BannerRequestDTO, userDetails?: UserDetails): Promise<any> => {
        // Create FormData
        const formData = new FormData();

        // Append the file
        formData.append('file', file);

        // Append the request DTO as a string
        formData.append('reqDTO', JSON.stringify(reqDTO));

        // Append the request userDetails as a string
        formData.append('userDetails', JSON.stringify(userDetails));

        // Send the POST request
        return postData<any>('/api/v1/portal/cms/banners/create-banner', formData, 'multipart/form-data');
    };

    //get-popups
    const postGetPopups = async (data: PopupSearchRequest): Promise<PopupInfoResponse> => {
        return postData<PopupInfoResponse>('/api/v1/portal/cms/popups/get-popups', data);
    };

    //create-popup
    const postCreatePopup = async (file: File, reqDTO: PopupRequestDTO, userDetails?: UserDetails): Promise<any> => {
        // Create FormData
        const formData = new FormData();

        // Append the file
        formData.append('file', file);

        // Append the request DTO as a string
        formData.append('reqDTO', JSON.stringify(reqDTO));

        // Append the request userDetails as a string
        formData.append('userDetails', JSON.stringify(userDetails));

        // Send the POST request
        return postData<any>('/api/v1/portal/cms/popups/create-popup', formData, 'multipart/form-data');
    };

    //update-popup
    const postUpdatePopup = async (file: File, reqDTO: PopupRequestDTO, userDetails?: UserDetails): Promise<any> => {
        // update FormData
        const formData = new FormData();

        // Append the file
        formData.append('file', file);

        // Append the request DTO as a string
        formData.append('reqDTO', JSON.stringify(reqDTO));

        // Append the request userDetails as a string
        formData.append('userDetails', JSON.stringify(userDetails));

        // Send the POST request
        return postData<any>('/api/v1/portal/cms/popups/update-popup', formData, 'multipart/form-data');
    };

    //get-GetStdScheduleSites
    const postGetStdScheduleSites = async (): Promise<StdScheduleSite[]> => {
        return postData<StdScheduleSite[]>('/api/v1/portal/cms/schedules/get-std-schedule-sites', {});
    };

    //get-GetStdScheduleSite
    const postGetStdScheduleSite = async (data: StdScheduleSiteRequest): Promise<StdScheduleSiteResponse> => {
        return postData<StdScheduleSiteResponse>('/api/v1/portal/cms/schedules/get-std-schedule-site', data);
    };

    //update-GetStdScheduleSite
    const postUpdateStdScheduleSite = async (data: UpdateStdScheduleSiteRequest): Promise<any> => {
        return postData<any>('/api/v1/portal/cms/schedules/update-std-schedule-site', data);
    };

    //GetStdSchedules
    const postGetStdSchedules = async (data: StdSchedulesRequest): Promise<StdSchedulesResponse> => {
        return postData<StdSchedulesResponse>('/api/v1/portal/cms/schedules/get-std-schedules', data);
    };

    //GetStdSchedule
    const postGetStdSchedule = async (data: StdScheduleRequest): Promise<StdScheduleResponse> => {
        return postData<StdScheduleResponse>('/api/v1/portal/cms/schedules/get-std-schedule', data);
    };

    //postUpdateStdSchedule
    const postUpdateStdSchedule = async (data: UpdateStdScheduleRequest): Promise<any> => {
        return postData<any>('/api/v1/portal/cms/schedules/update-std-schedule', data);
    };

    return {
        postBanners,
        postCreateBanner,
        postGetPopups,
        postCreatePopup,
        postUpdatePopup,
        postGetStdScheduleSites,
        postGetStdScheduleSite,
        postUpdateStdScheduleSite,
        postGetStdSchedules,
        postGetStdSchedule,
        postUpdateStdSchedule,
    };
};
