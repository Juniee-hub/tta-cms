import { DeleteResponse, RoadmapsDetailsResponse, RoadmapsResponse, UtilizationmapsDetailsResponse, UtilizationmapsResponse } from '@/types/icts/types';
import {
    DeleteRoadmapsDetailsRequest,
    DeleteRoadmapsRequest,
    DeleteUtilizationmapsRequest,
    RoadmapDetailsCreateDTORequest,
    RoadmapDetailsUpdateDTORequest,
    RoadmapRequestCreateDTO,
    RoadmapRequestUpdateDTO,
    RoadmapsDetailsRequest,
    RoadmapsRequest,
    UtilizationmapsRequest,
    UtilizationmapsRequestCreateDTO,
    UtilizationmapsRequestUpdateDTO,
} from '@/types/parameters';
import { useApi } from './apiService';

export const useApiPortals = () => {
    const { postData, getImageFile } = useApi();

    //get-roadmaps
    const postRoadmaps = async (request: RoadmapsRequest): Promise<RoadmapsResponse> => {
        return postData<RoadmapsResponse>('/api/v1/strategy/cms/roadmaps/get-roadmaps', request);
    };
    //get-roadmaps
    const getRoadmapImage = async (url: string): Promise<Blob> => {
        return getImageFile<Blob>(url);
    };

    const postCreateRoadmaps = async (file: File, reqDTO: RoadmapRequestCreateDTO): Promise<any> => {
        // Create FormData
        const formData = new FormData();

        // Append the file
        formData.append('file', file);

        // Append the request DTO as a JSON Blob
        formData.append('reqDTO', new Blob([JSON.stringify(reqDTO)], { type: 'application/json' }));

        // // Append the request userDetails as a string
        // formData.append('userDetails', JSON.stringify(userDetails));

        // Send the POST request
        return postData<any>('/api/v1/strategy/cms/roadmaps/create-roadmap', formData, 'multipart/form-data');
    };

    const postUpdateRoadmaps = async (file: File, reqDTO: RoadmapRequestUpdateDTO): Promise<any> => {
        // Create FormData
        const formData = new FormData();

        // Append the file
        formData.append('file', file);

        // Append the request DTO as a JSON Blob
        formData.append('reqDTO', new Blob([JSON.stringify(reqDTO)], { type: 'application/json' }));

        // // Append the request userDetails as a string
        // formData.append('userDetails', JSON.stringify(userDetails));

        // Send the POST request
        return postData<any>('/api/v1/strategy/cms/roadmaps/update-roadmap', formData, 'multipart/form-data');
    };
    const postDeleteRoadmapsDetails = async (data: DeleteRoadmapsDetailsRequest): Promise<DeleteResponse> => {
        return postData<DeleteResponse>('/api/v1/strategy/cms/roadmaps/details/delete-detail', data);
    };

    const postDeleteRoadmaps = async (data: DeleteRoadmapsRequest): Promise<DeleteResponse> => {
        return postData<DeleteResponse>('/api/v1/strategy/cms/roadmaps/delete-roadmaps', data);
    };

    const getDetailsRoadmaps = async (request: RoadmapsDetailsRequest): Promise<RoadmapsDetailsResponse> => {
        return postData<RoadmapsDetailsResponse>('/api/v1/strategy/cms/roadmaps/details/get-details', request);
    };

    //get-utilizationmaps
    const postUtilizationmaps = async (request: UtilizationmapsRequest): Promise<UtilizationmapsResponse> => {
        return postData<UtilizationmapsResponse>('/api/v1/strategy/cms/utilizationmaps/get-utilizationmaps', request);
    };

    const postCreateUtilizationmaps = async (request: UtilizationmapsRequestCreateDTO): Promise<any> => {
        return postData<any>('/api/v1/strategy/cms/utilizationmaps/create-utilizationmap', request);
    };

    const postUpdateUtilizationmaps = async (request: UtilizationmapsRequestUpdateDTO): Promise<any> => {
        return postData<any>('/api/v1/strategy/cms/utilizationmaps/update-utilizationmap', request);
    };

    const postDeleteUtilizationmaps = async (data: DeleteUtilizationmapsRequest): Promise<DeleteResponse> => {
        return postData<DeleteResponse>('/api/v1/strategy/cms/utilizationmaps/delete-utilizationmap', data);
    };

    const postCreateRoadmapsDetails = async (file: File, reqDTO: RoadmapDetailsCreateDTORequest): Promise<any> => {
        // Create FormData
        const formDataDetails = new FormData();

        // Append the file
        formDataDetails.append('file', file);

        // Append the request DTO as a JSON Blob
        formDataDetails.append('reqDTO', new Blob([JSON.stringify(reqDTO)], { type: 'application/json' }));

        // Send the POST request
        return postData<any>('/api/v1/strategy/cms/roadmaps/details/create-detail', formDataDetails, 'multipart/form-data');
    };

    const postUpdateRoadmapsDetails = async (file: File, reqDTO: RoadmapDetailsUpdateDTORequest): Promise<any> => {
        // Create FormData
        const formDataDetails = new FormData();

        // Append the file
        formDataDetails.append('file', file);

        // Append the request DTO as a JSON Blob
        formDataDetails.append('reqDTO', new Blob([JSON.stringify(reqDTO)], { type: 'application/json' }));

        // Send the POST request
        return postData<any>('/api/v1/strategy/cms/roadmaps/details/update-detail', formDataDetails, 'multipart/form-data');
    };

    const getDetailsUtilizationmaps = async (request: RoadmapsDetailsRequest): Promise<UtilizationmapsDetailsResponse> => {
        return postData<UtilizationmapsDetailsResponse>('/api/v1/strategy/cms/utilizationmaps/details/get-details', request);
    };

    return {
        postRoadmaps,
        getDetailsRoadmaps,
        getRoadmapImage,
        postUpdateRoadmaps,
        postCreateRoadmaps,
        postDeleteRoadmaps,
        postUtilizationmaps,
        postUpdateUtilizationmaps,
        postDeleteUtilizationmaps,
        postCreateUtilizationmaps,
        postCreateRoadmapsDetails,
        postUpdateRoadmapsDetails,
        postDeleteRoadmapsDetails,
        getDetailsUtilizationmaps,
    };
};
