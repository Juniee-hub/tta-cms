import {
    CreateEntryResponse,
    DataModelsResponse,
    DeleteEntryResponse,
    DeleteKeywordLinkResponse,
    DeleteResponse,
    FusionServiceEntryResponse,
    FusionServiceResponse,
    IctPlanDetailResponse,
    IctPlanMastersResponse,
    KeywordLinkResponse,
    KeywordLinksResponse,
    LevelResponse,
    RoadmapsDetailsResponse,
    RoadmapsResponse,
    SurveysResponse,
    UpdateDataLevelsResponse,
    UpdateDatasResponse,
    UpdateKeywordLinkResponse,
    UtilizationmapsDetailsResponse,
    UtilizationmapsResponse,
} from '@/types/icts/types';
import {
    CreateEntryRequest,
    CreateSurveyDetailRequest,
    CreateSurveyRequest,
    DeleteDetailsUtilizationmapsRequest,
    DeleteEntryRequest,
    DeleteKeywordLinkRequest,
    DeleteRoadmapsDetailsRequest,
    DeleteRoadmapsRequest,
    DeleteSurveyRequest,
    DeleteUtilizationmapsRequest,
    FusionServiceEntryRequest,
    GetSurveyRequest,
    IctPlanDetailRequest,
    KeywordLinkRequest,
    KeywordLinksRequest,
    LevelRequest,
    RoadmapDetailsCreateDTORequest,
    RoadmapDetailsUpdateDTORequest,
    RoadmapRequestCreateDTO,
    RoadmapRequestUpdateDTO,
    RoadmapsDetailsRequest,
    RoadmapsRequest,
    SurveysRequest,
    UpdateDataLevelsRequest,
    UpdateDatasRequest,
    UpdateEntryRequest,
    UpdateKeywordLinkRequest,
    UpdateModelRequest,
    UpdateSurveyDetailRequest,
    UpdateSurveyRequest,
    UpdateViewModelRequest,
    UtilizationmapsDetailUpdateDTORequest,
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

    const deleteDetailsUtilizationmaps = async (request: DeleteDetailsUtilizationmapsRequest): Promise<any> => {
        return postData<any>('/api/v1/strategy/cms/utilizationmaps/details/delete-detail', request);
    };

    const getDataModels = async (): Promise<DataModelsResponse> => {
        return postData<DataModelsResponse>('/api/v1/strategy/cms/models/datas/get-data-models', {});
    };

    const updateModel = async (request: UpdateModelRequest): Promise<any> => {
        return postData<any>('/api/v1/strategy/cms/models/datas/update-model', request);
    };

    const updateViewModel = async (request: UpdateViewModelRequest): Promise<any> => {
        return postData<any>('/api/v1/strategy/cms/models/datas/update-view-model', request);
    };

    const getLevel = async (request: LevelRequest): Promise<LevelResponse> => {
        return postData<LevelResponse>('/api/v1/strategy/cms/models/datas/get-level', request);
    };

    const updateDatas = async (request: UpdateDatasRequest): Promise<UpdateDatasResponse> => {
        return postData<UpdateDatasResponse>('/api/v1/strategy/cms/models/datas/get-update-datas', request);
    };

    const updateEntry = async (request: UpdateEntryRequest): Promise<any> => {
        return postData<any>('/api/v1/strategy/cms/models/datas/update-entry', request);
    };

    const createEntry = async (request: CreateEntryRequest): Promise<CreateEntryResponse> => {
        return postData<CreateEntryResponse>('/api/v1/strategy/cms/models/datas/create-entry', request);
    };

    const deleteEntry = async (request: DeleteEntryRequest): Promise<DeleteEntryResponse> => {
        return postData<DeleteEntryResponse>('/api/v1/strategy/cms/models/datas/delete-entry', request);
    };

    const getKeywordLinks = async (request: KeywordLinksRequest): Promise<KeywordLinksResponse> => {
        return postData<KeywordLinksResponse>('/api/v1/strategy/cms/models/datas/get-keyword-links', request);
    };

    const getKeywordLink = async (request: KeywordLinkRequest): Promise<KeywordLinkResponse> => {
        return postData<KeywordLinkResponse>('/api/v1/strategy/cms/models/datas/get-keyword-link', request);
    };

    const deleteKeywordLink = async (request: DeleteKeywordLinkRequest): Promise<DeleteKeywordLinkResponse> => {
        return postData<DeleteKeywordLinkResponse>('/api/v1/strategy/cms/models/datas/delete-keyword-links', request);
    };

    const getIctPlanMasters = async (): Promise<IctPlanMastersResponse> => {
        return postData<IctPlanMastersResponse>('/api/v1/strategy/cms/models/datas/get-ict-plan-masters', {});
    };

    const getIctPlanDetails = async (request: IctPlanDetailRequest): Promise<IctPlanDetailResponse> => {
        return postData<IctPlanDetailResponse>('/api/v1/strategy/cms/models/datas/get-ict-plan-details', request);
    };

    const updateKeywordLink = async (request: UpdateKeywordLinkRequest): Promise<UpdateKeywordLinkResponse> => {
        return postData<UpdateKeywordLinkResponse>('/api/v1/strategy/cms/models/datas/update-keyword-link', request);
    };

    const getFusionService = async (): Promise<FusionServiceResponse> => {
        return postData<FusionServiceResponse>('/api/v1/strategy/cms/models/datas/get-fusion-service', {});
    };

    const getFusionServiceEntry = async (request: FusionServiceEntryRequest): Promise<FusionServiceEntryResponse> => {
        return postData<FusionServiceEntryResponse>('/api/v1/strategy/cms/models/datas/get-fusion-service-entry', request);
    };

    const getUpdateDataLevels = async (request: UpdateDataLevelsRequest): Promise<UpdateDataLevelsResponse> => {
        return postData<UpdateDataLevelsResponse>('api/v1/strategy/cms/models/datas/get-update-data-levels', request);
    };

    const Surveys = async (request: SurveysRequest): Promise<SurveysResponse> => {
        return postData<SurveysResponse>('/api/v1/strategy/cms/surveys', request);
    };

    const getSurvey = async (request: GetSurveyRequest): Promise<GetSurveyRequest> => {
        return postData<GetSurveyRequest>('/api/v1/strategy/cms/surveys/get-survey', request);
    };

    const postDeleteSurvey = async (request: DeleteSurveyRequest): Promise<any> => {
        return postData<any>('/api/v1/strategy/cms/surveys/delete-survey', request);
    };

    const postUpdateSurvey = async (request: UpdateSurveyRequest): Promise<any> => {
        return postData<any>('/api/v1/strategy/cms/surveys/update-survey', request);
    };

    const postCreateSurvey = async (request: CreateSurveyRequest): Promise<any> => {
        return postData<any>('/api/v1/strategy/cms/surveys/create-survey', request);
    };

    const postUpdateSurveyDetail = async (request: UpdateSurveyDetailRequest): Promise<any> => {
        return postData<any>('/api/v1/strategy/cms/surveys/update-survey-detail', request);
    };

    const postCreateSurveyDetail = async (request: CreateSurveyDetailRequest): Promise<any> => {
        return postData<any>('/api/v1/strategy/cms/surveys/create-survey-detail', request);
    };

    const postUpdateDetailUtilizationmaps = async (file: File, reqDTO: UtilizationmapsDetailUpdateDTORequest): Promise<any> => {
        // Create FormData
        const formDataDetails = new FormData();

        // Append the file
        formDataDetails.append('file', file);

        // Append the request DTO as a JSON Blob
        formDataDetails.append('reqDTO', new Blob([JSON.stringify(reqDTO)], { type: 'application/json' }));

        // Send the POST request
        return postData<any>('/api/v1/strategy/cms/utilizationmaps/details/update-detail', formDataDetails, 'multipart/form-data');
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
        getDataModels,
        updateModel,
        updateViewModel,
        getLevel,
        updateDatas,
        updateEntry,
        deleteEntry,
        createEntry,
        getKeywordLinks,
        getIctPlanMasters,
        getIctPlanDetails,
        updateKeywordLink,
        getFusionService,
        getFusionServiceEntry,
        deleteKeywordLink,
        getKeywordLink,
        getUpdateDataLevels,
        Surveys,
        getSurvey,
        postDeleteSurvey,
        postUpdateSurvey,
        postCreateSurvey,
        postUpdateSurveyDetail,
        postCreateSurveyDetail,
        deleteDetailsUtilizationmaps,
        postUpdateDetailUtilizationmaps,
    };
};
