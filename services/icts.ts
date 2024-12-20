import { RoadmapsDetails, RoadmapsList } from '@/types/icts/types';
import { PaginationRequest, RoadmapRequestUpdateDTO, RoadmapsDetailsRequest, RoadmapsRequest } from '@/types/parameters';
import { useApi } from './apiService';

export const useApiPortals = () => {
    const { postData } = useApi();

    const getRoadmaps = async (paginationData: PaginationRequest, searchData: RoadmapsRequest): Promise<RoadmapsList> => {
        const requestBody = {
            ...paginationData,
            ...searchData,
        };

        return postData<RoadmapsList>('/api/v1/strategy/cms/roadmaps/get-roadmaps', requestBody);
    };

    const getDetails = async (paginationData: PaginationRequest, searchData: RoadmapsDetailsRequest): Promise<RoadmapsDetails> => {
        const requestBody = {
            ...paginationData,
            ...searchData,
        };

        return postData<RoadmapsDetails>('/api/v1/strategy/cms/roadmaps/details/get-details', requestBody);
    };

    const postUpdateRoadmap = async (file: File, reqDTO: RoadmapRequestUpdateDTO): Promise<any> => {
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

    return {
        getRoadmaps,
        getDetails,
        postUpdateRoadmap,
    };
};
