import { RoadmapsList, RoadmapsDetails, Roadmap } from '@/types/icts/types';
import { PaginationRequest, RequestRoadmap, RoadmapsDetailsRequest, RoadmapsRequest, SearchRequest } from '@/types/parameters';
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

    const getRoadmap = async (data: RequestRoadmap): Promise<Roadmap> => {
        return postData<Roadmap>('/api/v1/strategy/cms/roadmaps/get-roadmap', data);
    };

    const getDetails = async (paginationData: PaginationRequest, searchData: RoadmapsDetailsRequest): Promise<RoadmapsDetails> => {
        const requestBody = {
            ...paginationData,
            ...searchData,
        };

        return postData<RoadmapsDetails>('/api/v1/strategy/cms/roadmaps/details/get-details', requestBody);
    };

    return {
        getRoadmap,
        getRoadmaps,
        getDetails,
    };
};
