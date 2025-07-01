import {
    CreateEntryResponse,
    DataModelsResponse,
    DeleteEntryResponse,
    DeleteKeywordLinkResponse,
    DeleteResponse,
    FusionServiceEntryResponse,
    FusionServiceResponse,
    IctPlanVersionsResponse,
    IctPlanDetailResponse,
    // CreateRoadmapLinkResponse,
    // KeywordLinkResponse,
    KeywordLinksResponse,
    KeywordLinkItem,
    ModelDropDownResponse,
    LevelEntrysResponse,
    LevelDropDownResponse,
    RoadmapsDetailsResponse,
    RoadmapsDetailResponse,
    RoadmapsResponse,
    SurveysResponse,
    GetSurveyResponse,
    SurveyCategory,
    SurveyDetail,
    UpdateDataLevelsResponse,
    UpdateDatasResponse,
    GetViewModelsResponse,
    UpdateKeywordLinkResponse,
    UtilizationmapsDetailsResponse,
    UtilizationmapDetailResponse,
    UtilizationmapsResponse,
    UtilizationmapResponse,
    CodeIdResponse,
    CodeIdFusionResponse,
    SurveyQuestionOptions,
    GetAiNavigatorResponse,
    ClassificationLevelsResponse,
    GetStandardStructureDataDashboardResponse,
    GetStandardVariationTrendResponse,
    UserActivity,
    DataReport,
    VisitorAffiliation,
    Purpose,
    PopularityEntrys,
    Codes,
    Code,
    GetPopularityEntryResponse,
} from '@/types/icts/types';
import {
    CreateEntryRequest,
    CreateSurveyDetailRequest,
    CreateSurveyRequest,
    DeleteDetailsUtilizationmapsRequest,
    DeleteEntryRequest,
    CreateModelRequest,
    DeleteKeywordLinkRequest,
    DeleteRoadmapsDetailsRequest,
    DeleteRoadmapsRequest,
    DeleteSurveyRequest,
    DeleteUtilizationmapsRequest,
    FusionServiceEntryRequest,
    GetSurveyRequest,
    GetSurveyCategoryRequest,
    IctPlanVersionRequest,
    IctPlanDetailRequest,
    CreateRoadmapLinkRequest,
    CreateStrategyLinkRequest,
    KeywordLinkRequest,
    KeywordLinksRequest,
    getModelDropDownRequest,
    getLevelDropDownRequest,
    getLevelEntrysRequest,
    RoadmapDetailsCreateDTORequest,
    RoadmapDetailsUpdateDTORequest,
    RoadmapRequestCreateDTO,
    RoadmapRequestUpdateDTO,
    RoadmapsDetailsRequest,
    RoadmapsDetailRequest,
    RoadmapsRequest,
    RequestRoadmap,
    RequestCodeId,
    SurveysRequest,
    UpdateDataLevelsRequest,
    UpdateDatasRequest,
    UpdateCSVFileRequest,
    GetViewModelsRequest,
    GetEntryRequest,
    UpdateEntryRequest,
    UpdateKeywordRoadmapLinkRequest,
    UpdateKeywordStrategyLinkRequest,
    GetModelRequest,
    DeleteModelRequest,
    UpdateIconImgRequest,
    UpdateColorRequest,
    UpdateActiveFlagRequest,
    UpdateDisplayOrderRequest,
    UpdateModelRequest,
    GetSurveyDetailRequest,
    UpdateSurveyDetailRequest,
    UpdateSurveyRequest,
    UpdateViewModelRequest,
    UtilizationmapsDetailUpdateDTORequest,
    UtilizationmapsDetailCreateDTORequest,
    UtilizationmapsRequest,
    UtilizationmapRequest,
    UtilizationmapsRequestCreateDTO,
    UtilizationmapsRequestUpdateDTO,
    GetSurveyQuestionOptionsRequest,
    UpdateLevelEntrysDisplayOrderRequest,
    GetAiNavigatorRequest,
    CreateMaintenanceRequest,
    getClassificationLevelsRequest,
    updateClassificationRequest,
    GetStandardStructureDataDashboardRequest,
    GetStandardVariationTrendRequest,
    GetStatisticsUserActivityRequest,
    GetStatisticsDataReportRequest,
    GetStatisticsVisitorAffiliationRequest,
    GetStatisticsPurposeRequest,
    GetPopularityEntrysRequest,
    GetCodesRequest,
    GetCodeRequest,
    UpdateCodeRequest,
    UpdateCodeDisplayOrderRequest,
    CreateCodeRequest,
    DeleteCodeRequest,
    GetPopularityEntryRequest,
    GetSurveyStatisticRequest,
} from '@/types/parameters';

import { useApi } from './apiService';
interface BlobResponse {
    blob: Blob;
    fileName: string;
}
interface PDFResponse {
    data: Blob;
    headers: Headers | any;
    filename: string;
}

interface CsvResponse {
    blob: Blob;
    fileName: string;
}

export const useApiPortals = () => {
    const { postData, getData, getCSVData, getImageFile, getPdfFile, getBlobFile } = useApi();

    const getDownloadCommonFile = async (type: string, id: number): Promise<BlobResponse> => {
        const url = `/api/v1/cms/files/download/${type}/${id}`;
        return getBlobFile<BlobResponse>(url);
    };
    const getPDFViewerCommonFile = async (type: string, id: number, onProgress: (progress: number) => void, signal?: AbortSignal): Promise<PDFResponse> => {
        const url = `/api/v1/cms/files/download/${type}/${id}`;
        return getPdfFile<PDFResponse>(url, undefined, onProgress, signal);
    };

    //get-roadmaps
    const postRoadmaps = async (request: RoadmapsRequest, page = 0, size = 20): Promise<RoadmapsResponse> => {
        const url = `/api/v1/strategy/cms/roadmaps/get-roadmaps?page=${page}&size=${size}`;
        return postData<RoadmapsResponse>(url, request);
    };

    const postRoadmap = async (reqDTO: RequestRoadmap): Promise<any> => {
        return postData<any>('/api/v1/strategy/cms/roadmaps/get-roadmap', reqDTO);
    };
    
    //get-roadmaps
    const getRoadmapImage = async (url: string): Promise<Blob> => {
        return getImageFile<Blob>(url);
    };
    
    //get-roadmaps
    const getRoadmapCodedId = async (reqDTO: RequestCodeId): Promise<CodeIdResponse> => {
        return postData<CodeIdResponse>('/api/v1/strategy/cms/roadmaps/get-codes', reqDTO);
    };

    const postCreateRoadmaps = async (file: File, reqDTO: RoadmapRequestCreateDTO): Promise<any> => {
        const formData = createFormData(file, reqDTO, "file");
        return postData<any>('/api/v1/strategy/cms/roadmaps/create-roadmap', formData, 'multipart/form-data');
    };

    const postUpdateRoadmaps = async (file: File, reqDTO: RoadmapRequestUpdateDTO): Promise<any> => {
        const formData = createFormData(file, reqDTO, "file");
        return postData<any>('/api/v1/strategy/cms/roadmaps/update-roadmap', formData, 'multipart/form-data');
    };

    const postDeleteRoadmapsDetails = async (data: DeleteRoadmapsDetailsRequest): Promise<DeleteResponse> => {
        return postData<DeleteResponse>('/api/v1/strategy/cms/roadmaps/details/delete-detail', data);
    };

    const postDeleteRoadmaps = async (data: DeleteRoadmapsRequest): Promise<DeleteResponse> => {
        return postData<DeleteResponse>('/api/v1/strategy/cms/roadmaps/delete-roadmaps', data);
    };

    const getDetailsRoadmaps = async (request: RoadmapsDetailsRequest, page = 0, size = 20): Promise<RoadmapsDetailsResponse> => {
        const url = `/api/v1/strategy/cms/roadmaps/details/get-details?page=${page}&size=${size}`;
        return postData<RoadmapsDetailsResponse>(url, request);
    };

    const getDetailRoadmap = async (request: RoadmapsDetailRequest): Promise<RoadmapsDetailResponse> => {
        return postData<RoadmapsDetailResponse>('/api/v1/strategy/cms/roadmaps/details/get-detail', request);
    };

    const RoadmpaPDFViewer = async (detailId: number, onProgress: (progress: number) => void, signal?: AbortSignal): Promise<{ data: Blob; headers: Headers, filename: string }> => {
        const url = `/api/v1/strategy/cms/roadmaps/file/viewer/${detailId}`;
        return getPdfFile<Blob>(url, undefined, onProgress, signal);
    };

    const RoadmpaPDFDownload = async (detailId: number, onProgress: (progress: number) => void, signal?: AbortSignal): Promise< { data: Blob; headers: Headers, filename: string } > => {
        const url = `/api/v1/strategy/cms/roadmaps/file/download/${detailId}`;
        return getPdfFile<Blob>(url, undefined, onProgress, signal);
    };

    const UtilizationPDFViewer = async (detailId: number, onProgress: (progress: number) => void, signal?: AbortSignal): Promise< { data: Blob; headers: Headers, filename: string } > => {
        const url = `/api/v1/strategy/cms/utilizationmaps/file/viewer/${detailId}`;
        return getPdfFile<Blob>(url, undefined, onProgress, signal);
    };

    const UtilizationPDFDownload = async (detailId: number, onProgress: (progress: number) => void, signal?: AbortSignal): Promise< { data: Blob; headers: Headers, filename: string } > => {
        const url = `/api/v1/strategy/cms/utilizationmaps/file/download/${detailId}`;
        return getPdfFile<Blob>(url, undefined, onProgress, signal);
    };

    //get-utilizationmaps
    const postUtilizationmaps = async (request: UtilizationmapsRequest, page = 0, size = 20): Promise<UtilizationmapsResponse> => {
        const url = `/api/v1/strategy/cms/utilizationmaps/get-utilizationmaps?page=${page}&size=${size}`;
        return postData<UtilizationmapsResponse>(url, request);
    };

    //get-utilizationmap
    const postUtilizationmap = async (request: UtilizationmapRequest): Promise<UtilizationmapResponse> => {
        return postData<UtilizationmapResponse>('/api/v1/strategy/cms/utilizationmaps/get-utilizationmap', request);
    };

    //get-utilizationmap
    const getUtilizationmapCodedId = async (request: RequestCodeId): Promise<CodeIdResponse> => {
        return postData<CodeIdResponse>('/api/v1/strategy/cms/utilizationmaps/get-codes', request);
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

    const postCreateRoadmapsDetails = async (file: File | File[], reqDTO: RoadmapDetailsCreateDTORequest): Promise<any> => {
        const formData = createFormData(file, reqDTO, "file");
        return postData<any>('/api/v1/strategy/cms/roadmaps/details/create-detail', formData, 'multipart/form-data');
    };

    const postUpdateRoadmapsDetails = async (file: File | File[], reqDTO: RoadmapDetailsUpdateDTORequest): Promise<any> => {
        const formData = createFormData(file, reqDTO, "file");
        return postData<any>('/api/v1/strategy/cms/roadmaps/details/update-detail', formData, 'multipart/form-data');
    };

    const getDetailsUtilizationmaps = async (request: RoadmapsDetailsRequest, page = 0, size = 20): Promise<UtilizationmapsDetailsResponse> => {
        const url = `/api/v1/strategy/cms/utilizationmaps/details/get-details?page=${page}&size=${size}`;
        return postData<UtilizationmapsDetailsResponse>(url, request);
    };

    const getDetailUtilizationmaps = async (request: RoadmapsDetailRequest): Promise<UtilizationmapDetailResponse> => {
        return postData<UtilizationmapDetailResponse>('/api/v1/strategy/cms/utilizationmaps/details/get-detail', request);
    };

    const deleteDetailsUtilizationmaps = async (request: DeleteDetailsUtilizationmapsRequest): Promise<any> => {
        return postData<any>('/api/v1/strategy/cms/utilizationmaps/details/delete-detail', request);
    };

    // ICT 표준화 전략 > 표준구조모델 > 데이터 대시보드
    const getStandardStructureDataDashboard = async (request: GetStandardStructureDataDashboardRequest): Promise<GetStandardStructureDataDashboardResponse[]> => {
        return postData<GetStandardStructureDataDashboardResponse[]>('/api/v1/strategy/cms/statistics/get-std-variation-trend', request);
    };

    const getModels = async (request: GetModelRequest): Promise<DataModelsResponse> => {
        return postData<DataModelsResponse>('/api/v1/strategy/cms/models/get-models', request);
    };

    const DeleteModels = async (request: DeleteModelRequest): Promise<any> => {
        return postData<any>('/api/v1/strategy/cms/models/delete-model', request);
    };

    const getTechDivCode = async (request: RequestCodeId): Promise<CodeIdResponse> => {
        return postData<CodeIdResponse>('/api/v1/strategy/cms/models/get-codes', request);
    };

    const updateIconImg = async (file: File, reqDTO: UpdateIconImgRequest): Promise<any> => {
        const formData = createFormData(file, reqDTO, "file")
        return postData<any>('/api/v1/strategy/cms/models/update-icon-img', formData, 'multipart/form-data');
    };

    const updateColor = async (request: UpdateColorRequest): Promise<any> => {
        return postData<any>('/api/v1/strategy/cms/models/update-model-color', request);
    };

    const updateActiveFlag = async (request: UpdateActiveFlagRequest): Promise<any> => {
        return postData<any>('/api/v1/strategy/cms/models/update-model-active-flag', request);
    };

    const updateDisplayOrder = async (request: UpdateDisplayOrderRequest): Promise<any> => {
        return postData<any>('/api/v1/strategy/cms/models/update-display-order', request);
    };

    // const updateModel = async (request: UpdateModelRequest): Promise<any> => {
    //     return postData<any>('/api/v1/strategy/cms/models/datas/update-model', request);
    // };
    
    const updateViewModel = async (request: UpdateViewModelRequest): Promise<any> => {
        return postData<any>('/api/v1/strategy/cms/models/update-view-model', request);
    };
    
    const getModelDropDown = async (request: getModelDropDownRequest): Promise<ModelDropDownResponse> => {
        return postData<ModelDropDownResponse>('/api/v1/strategy/cms/models/get-models-drop-down', request);
    };
    
    const getLevelDropDown = async (request: getLevelDropDownRequest): Promise<LevelDropDownResponse> => {
        return postData<LevelDropDownResponse>('/api/v1/strategy/cms/models/get-levels-drop-down', request);
    };
    
    const updateClassification = async (request: updateClassificationRequest): Promise<any> => {
        return postData<any>('/api/v1/strategy/cms/models/update-classification', request);
    };
    
    const getClassificationLevels = async (request: getClassificationLevelsRequest): Promise<ClassificationLevelsResponse[]> => {
        return postData<ClassificationLevelsResponse[]>('/api/v1/strategy/cms/models/get-all-levels', request);
    };
    
    const getLevelEntrys = async (request: getLevelEntrysRequest): Promise<LevelEntrysResponse> => {
        return postData<LevelEntrysResponse>('/api/v1/strategy/cms/models/get-level-entrys', request);
    };
    
    const updateLevelEntrysDisplayOrder = async (request: UpdateLevelEntrysDisplayOrderRequest): Promise<any> => {
        return postData<any>('/api/v1/strategy/cms/models/update-level-entrys-display-order', request);
    };

    const updateDatas = async (request: UpdateDatasRequest): Promise<UpdateDatasResponse> => {
        return postData<UpdateDatasResponse>('/api/v1/strategy/cms/models/datas/get-update-datas', request);
    };
    
    const updateCSVFile = async (file:File, reqDTO: UpdateCSVFileRequest): Promise<any> => {
        const formData = createFormData(file, reqDTO, "file")
        return postData<any>('/api/v1/strategy/cms/models/update-csv-file', formData, 'multipart/form-data');
    };

    const DownloadCSVFile = async (modelId: number): Promise<any> => {
        const url = `/api/v1/strategy/cms/models/file/download/${modelId}`;
        return getCSVData<any>(url);
    };

    const getAiNavigator = async (request: GetAiNavigatorRequest): Promise<GetAiNavigatorResponse> => {
        return postData<GetAiNavigatorResponse>('/api/v1/strategy/cms/models/get-ai-navi', request);
    };

    const getAiNavigatorOrgDropDown = async (request: any): Promise<any> => {
        return postData<any>('/api/v1/strategy/cms/models/get-ai-navi-org-drop-down', request);
    };


    const getViewModels = async (request: GetViewModelsRequest): Promise<GetViewModelsResponse> => {
        return postData<GetViewModelsResponse>('/api/v1/strategy/cms/models/get-view-models', request  );
    };

    const getEntry = async (request: GetEntryRequest): Promise<any> => {
        return postData<any>('/api/v1/strategy/cms/models/get-entrys', request);
    };

    const updateEntry = async (request: UpdateEntryRequest): Promise<any> => {
        return postData<any>('/api/v1/strategy/cms/models/update-entry', request);
    };

    const createEntry = async (request: CreateEntryRequest): Promise<CreateEntryResponse> => {
        return postData<CreateEntryResponse>('/api/v1/strategy/cms/models/create-entry', request);
    };
    
    const deleteEntry = async (request: DeleteEntryRequest): Promise<DeleteEntryResponse> => {
        return postData<DeleteEntryResponse>('/api/v1/strategy/cms/models/delete-entry', request);
    };
    
    const createModel = async (reqDTO: CreateModelRequest, csvFile: File | null, iconFile: File | null): Promise<any> => {
        const formData = createModelFormData(csvFile, iconFile, reqDTO);
        return postData<any>('/api/v1/strategy/cms/models/create-model', formData, 'multipart/form-data');
    };

    const getKeywordLinks = async (request: KeywordLinksRequest, page = 0, pageSize = 10): Promise<KeywordLinksResponse> => {
        const url = `/api/v1/strategy/cms/models/datas/keywords/get-keyword-links?page=${page}&size=${pageSize}`;
        return postData<KeywordLinksResponse>(url, request);
    };

    const getKeywordLink = async (request: KeywordLinkRequest): Promise<KeywordLinkItem> => {
        return postData<KeywordLinkItem>('/api/v1/strategy/cms/models/datas/keywords/get-keyword-link', request);
    };

    const deleteKeywordLink = async (request: DeleteKeywordLinkRequest): Promise<DeleteKeywordLinkResponse> => {
        return postData<DeleteKeywordLinkResponse>('/api/v1/strategy/cms/models/datas/keywords/delete-keyword-links', request);
    };

    const getIctPlanVersions = async (request: IctPlanVersionRequest): Promise<IctPlanVersionsResponse> => {
        return postData<IctPlanVersionsResponse>('/api/v1/strategy/cms/models/datas/keywords/get-ict-plan-versions', request);
    };

    const getIctPlanDetails = async (request: IctPlanDetailRequest): Promise<IctPlanDetailResponse> => {
        return postData<IctPlanDetailResponse>('/api/v1/strategy/cms/models/datas/keywords/get-ict-plan-details', request);
    };

    const createRoadmapLink = async (request: CreateRoadmapLinkRequest): Promise<any> => {
        return postData<any>('/api/v1/strategy/cms/models/datas/keywords/create-roadmap-link', request);
    };

    const createStrategyLink = async (request: CreateStrategyLinkRequest): Promise<any> => {
        return postData<any>('/api/v1/strategy/cms/models/datas/keywords/create-strategy-link', request);
    };

    const updateRoadmapKeywordLink = async (request: UpdateKeywordRoadmapLinkRequest): Promise<UpdateKeywordLinkResponse> => {
        return postData<UpdateKeywordLinkResponse>('/api/v1/strategy/cms/models/datas/keywords/update-roadmap-link', request);
    };

    const updateStrategyKeywordLink = async (request: UpdateKeywordStrategyLinkRequest): Promise<UpdateKeywordLinkResponse> => {
        return postData<UpdateKeywordLinkResponse>('/api/v1/strategy/cms/models/datas/keywords/update-strategy-link', request);
    };

    const getFusionService = async (): Promise<FusionServiceResponse[]> => {
        return postData<FusionServiceResponse[]>('/api/v1/strategy/cms/fusions/get-fusions', {});
    };

    const getFusionServiceEntry = async (request: FusionServiceEntryRequest): Promise<FusionServiceEntryResponse[]> => {
        return postData<FusionServiceEntryResponse[]>('/api/v1/strategy/cms/fusions/get-fusion-entrys', request);
    };

    const getFusionCodeId = async (request: RequestCodeId): Promise<CodeIdFusionResponse> => {
        return postData<CodeIdFusionResponse>('/api/v1/strategy/cms/fusions/get-fusion-service-drop-down', request);
    };

    const getFusionEntrysCsv = async (fusionService: number, searchType: string, keyword: string): Promise<CsvResponse> => {
        const url = `/api/v1/strategy/cms/fusions/get-fusion-entrys-csv?fusionService=${fusionService}&searchType=${searchType}&keyword=${keyword}`;
        return getCSVData<CsvResponse>(url);
    };

    const getUpdateDataLevels = async (request: UpdateDataLevelsRequest): Promise<UpdateDataLevelsResponse> => {
        return postData<UpdateDataLevelsResponse>('api/v1/strategy/cms/models/datas/get-update-data-levels', request);
    };

    // ICT 표준화 전략 > 표준구조모델 > 데이터 이용 현황
    const getStandardVariationTrend = async (request: GetStandardVariationTrendRequest): Promise<GetStandardVariationTrendResponse[]> => {
        return postData<GetStandardVariationTrendResponse[]>('/api/v1/strategy/cms/statistics/get-std-variation-trend', request);
    };

    const getSurveys = async (request: SurveysRequest, page = 0, size = 10): Promise<SurveysResponse> => {
        const url = `/api/v1/strategy/cms/surveys/get-surveys?page=${page}&size=${size}`;
        return postData<SurveysResponse>(url, request);
    };

    const getSurvey = async (request: GetSurveyRequest): Promise<GetSurveyResponse> => {
        return postData<GetSurveyResponse>('/api/v1/strategy/cms/surveys/get-survey', request);
    };

    const getSurveyCategory = async (request: GetSurveyCategoryRequest): Promise<SurveyCategory> => {
        return postData<SurveyCategory>('/api/v1/strategy/cms/surveys/get-category-drop-down', request);
    };

    const getSurveyStatistic = async (request: GetSurveyStatisticRequest): Promise<CsvResponse> => {
        const surveyId = request.surveyId;
        const startDate = request.startDate;
        const endDate = request.endDate;
        const url = `/api/v1/strategy/cms/surveys/get-survey-statistic/${surveyId}?startDate=${startDate}&endDate=${endDate}`;
        return getCSVData<CsvResponse>(url);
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

    const getSurveyQuestionOptions = async (request: GetSurveyQuestionOptionsRequest): Promise<SurveyQuestionOptions> => {
        return postData<SurveyQuestionOptions>('/api/v1/strategy/cms/surveys/get-question-options', request);
    };

    const getSurveyDetail = async (request: GetSurveyDetailRequest): Promise<SurveyDetail> => {
        return postData<SurveyDetail>('/api/v1/strategy/cms/surveys/get-survey-details', request);
    };
    
    const postUpdateSurveyDetail = async (request: UpdateSurveyDetailRequest): Promise<any> => {
        return postData<any>('/api/v1/strategy/cms/surveys/update-survey-detail', request);
    };

    const postCreateSurveyDetail = async (request: CreateSurveyDetailRequest): Promise<any> => {
        return postData<any>('/api/v1/strategy/cms/surveys/create-survey-detail', request);
    };

    const postCreateDetailUtilizationmaps = async (file: File | File[], reqDTO: UtilizationmapsDetailCreateDTORequest): Promise<any> => {
        const formData = createFormData(file, reqDTO, "file");
        return postData<any>('/api/v1/strategy/cms/utilizationmaps/details/create-detail', formData, 'multipart/form-data');
    };

    const postUpdateDetailUtilizationmaps = async (file: File | File[], reqDTO: UtilizationmapsDetailUpdateDTORequest): Promise<any> => {
        const formData = createFormData(file, reqDTO, "file");
        return postData<any>('/api/v1/strategy/cms/utilizationmaps/details/update-detail', formData, 'multipart/form-data');
    };

    const postCreateMaintenance = async (request: CreateMaintenanceRequest): Promise<any> => {
        return postData<any>('/api/v1/strategy/cms/models/create-maintenance', request);
    };

    const getPopularityEntry = async (request: GetPopularityEntryRequest): Promise<GetPopularityEntryResponse> => {
        return postData<GetPopularityEntryResponse>('/api/v1/strategy/cms/models/get-entry', request);
    };


    const createFormData = (file: File | File[], reqDTO: any, paramName:string = "files"): FormData => {
        const formData = new FormData();

        // Append the file(s)
        if (Array.isArray(file)) {
            if (file.length > 0) {
                file.forEach((f) => {
                    if (f instanceof File || !(f as any).fileId) {
                        formData.append(paramName, f);
                    }
                });
            } else {
                const emptyFile = new Blob([], { type: 'application/octet-stream' });
                formData.append(paramName, emptyFile, 'empty-file');
            }
        } else {
            if (file instanceof File) {
                formData.append(paramName, file);
            } else {
                const emptyFile = new Blob([], { type: 'application/octet-stream' });
                formData.append(paramName, emptyFile, 'empty-file');
            }
        }

        // 'files' 키가 있는지 확인
        if (!formData.has(paramName)) {
            const emptyFile = new Blob([], { type: 'application/octet-stream' });
            formData.append(paramName, emptyFile, 'empty-file');
        }

        // 변환 코드 publishedDate가 "2024-12" 이런식으로 들어가는데, iso 8601 형식으로 들어가야함
        if (reqDTO['publishedDate'] && /^\d{4}-\d{2}$/.test(reqDTO['publishedDate'])) {
            reqDTO['publishedDate'] = `${reqDTO['publishedDate']}-01T00:00:00.000Z`;
        }

        // Append the request DTO as a string
        formData.append('reqDTO', new Blob([JSON.stringify(reqDTO)], { type: 'application/json' }));

        return formData;
    };

    const createModelFormData = (csvFile: File | null, iconFile: File | null, reqDTO: any): FormData => {
        const formData = new FormData();

        if (csvFile instanceof File) {
            formData.append("csvFile", csvFile);
        } else {
            const emptyFile = new Blob([], { type: 'application/octet-stream' });
            formData.append("csvFile", emptyFile, 'empty-file');
        }

        if (iconFile instanceof File) {
            formData.append("iconFile", iconFile);
        } else {
            const emptyFile = new Blob([], { type: 'application/octet-stream' });
            formData.append("iconFile", emptyFile, 'empty-file');
        }

        // 'files' 키가 있는지 확인
        if (!formData.has("csvFile")) {
            const emptyFile = new Blob([], { type: 'application/octet-stream' });
            formData.append("csvFile", emptyFile, 'empty-file');
        }
        if (!formData.has("iconFile")) {
            const emptyFile = new Blob([], { type: 'application/octet-stream' });
            formData.append("iconFile", emptyFile, 'empty-file');
        }

        // Append the request DTO as a string
        formData.append('reqDTO', new Blob([JSON.stringify(reqDTO)], { type: 'application/json' }));

        return formData;
    };


    // 표준구조모델 > 접속자 통계
    const getUserActivity = async (request: GetStatisticsUserActivityRequest): Promise<UserActivity[]> => {
        return postData<UserActivity[]>('/api/v1/strategy/cms/statistics/get-user-activity', request);
    };

    // 표준구조모델 > 데이터 통계
    const getDataReport = async (request: GetStatisticsDataReportRequest): Promise<DataReport[]> => {
        return postData<DataReport[]>('/api/v1/strategy/cms/statistics/get-data-report', request);
    };

    // 표준구조모델 > 방문자 소속 조직 조회
    const getVisitorAffiliation = async (request: GetStatisticsVisitorAffiliationRequest): Promise<VisitorAffiliation[]> => {
        return postData<VisitorAffiliation[]>('/api/v1/strategy/cms/statistics/get-visitor-Affiliation', request);
    };

    // 표준구조모델 > 방문자 목적
    const getPurpose = async (request: GetStatisticsPurposeRequest): Promise<Purpose[]> => {
        return postData<Purpose[]>('/api/v1/strategy/cms/statistics/get-purpose', request);
    };

    // 표준구조모델 > 인기 표준 데이터 조회
    const getPopularityEntrys = async (request: GetPopularityEntrysRequest): Promise<PopularityEntrys[]> => {
        return postData<PopularityEntrys[]>('/api/v1/strategy/cms/statistics/get-popularity-entrys', request);
    };

    // 표준구조모델 > 방문자 목적 엑셀 다운로드
    const getPurposeCsv = async (type: string, startDate: string, endDate: string): Promise<CsvResponse> => {
        const url = `/api/v1/strategy/cms/statistics/get-purpose-csv?type=${type}&startDate=${startDate}&endDate=${endDate}`;
        return getCSVData<CsvResponse>(url);
    };

    // 표준구조모델 > 표준데이터 증감 추이 엑셀 다운
    const getStdVariationTrendCsv = async (upCodeId: number, startYear: number, endYear: number): Promise<CsvResponse> => {
        const url = `/api/v1/strategy/cms/statistics/get-std-variation-trend-csv?upCodeId=${upCodeId}&startYear=${startYear}&endYear=${endYear}`;
        return getCSVData<CsvResponse>(url);
    };

    // 표준구조모델 > CMS 이용자 통계 엑셀 다운
    const getUserActivityCsv = async (type: string, startDate: string, endDate: string): Promise<CsvResponse> => {
        const url = `/api/v1/strategy/cms/statistics/get-user-activity-csv?type=${type}&startDate=${startDate}&endDate=${endDate}`;
        return getCSVData<CsvResponse>(url);
    };

    // 표준구조모델 > 방문자 소속 조직 엑셀 다운
    const getVisitorAffiliationCsv = async (type: string, startDate: string, endDate: string): Promise<CsvResponse> => {
        const url = `/api/v1/strategy/cms/statistics/get-visitor-Affiliation-csv?type=${type}&startDate=${startDate}&endDate=${endDate}`;
        return getCSVData<CsvResponse>(url);
    };

    // 표준구조모델 > 인기 표준데이터 엑셀 다운
    const getPopularityEntrysCsv = async (type: string, startDate: string, endDate: string): Promise<CsvResponse> => {
        const url = `/api/v1/strategy/cms/statistics/get-popularity-entrys-csv?type=${type}&startDate=${startDate}&endDate=${endDate}`;
        return getCSVData<CsvResponse>(url);
    };

    // 표준구조모델 > 데이터 보고서 다운로드 엑셀 다운
    const getDataReportCsv = async (type: string, startDate: string, endDate: string): Promise<CsvResponse> => {
        const url = `/api/v1/strategy/cms/statistics/get-data-report-csv?type=${type}&startDate=${startDate}&endDate=${endDate}`;
        return getCSVData<CsvResponse>(url);
    };


    // 전략 >> 코드 관리
    const postGetCodes = async (request: GetCodesRequest): Promise<Codes[]> => {
        return postData<Codes[]>('/api/v1/strategy/cms/codes/get-codes', request);
    };

    const postGetCode = async (request: GetCodeRequest): Promise<Code> => {
        return postData<Code>('/api/v1/strategy/cms/codes/get-code', request);
    };

    const postCreateCode = async (request: CreateCodeRequest): Promise<any> => {
        return postData<any>('/api/v1/strategy/cms/codes/create-code', request);
    };

    const postUpdateCode = async (request: UpdateCodeRequest): Promise<any> => {
        return postData<any>('/api/v1/strategy/cms/codes/update-code', request);
    };

    const postUpdateCodeDisplayOrder = async (request: UpdateCodeDisplayOrderRequest[]): Promise<any> => {
        return postData<any>('/api/v1/strategy/cms/codes/update-code-display-order', request);
    };

    const postDeleteCode = async (request: DeleteCodeRequest): Promise<any> => {
        return postData<any>('/api/v1/strategy/cms/codes/delete-code', request);
    };

    return {
        postRoadmaps,
        postRoadmap,
        getDetailsRoadmaps,
        getDetailRoadmap,
        RoadmpaPDFViewer,
        RoadmpaPDFDownload,
        UtilizationPDFViewer,
        UtilizationPDFDownload,
        getRoadmapImage,
        getRoadmapCodedId,
        postUpdateRoadmaps,
        postCreateRoadmaps,
        postDeleteRoadmaps,
        postUtilizationmaps,
        postUtilizationmap,
        getUtilizationmapCodedId,
        postUpdateUtilizationmaps,
        postDeleteUtilizationmaps,
        postCreateUtilizationmaps,
        postCreateRoadmapsDetails,
        postUpdateRoadmapsDetails,
        postDeleteRoadmapsDetails,
        getDetailsUtilizationmaps,
        getDetailUtilizationmaps,
        getModels,
        DeleteModels,
        getTechDivCode,
        updateIconImg,
        updateColor,
        updateActiveFlag,
        updateDisplayOrder,
        DownloadCSVFile,
        getAiNavigator,
        getAiNavigatorOrgDropDown,
        getViewModels,
        updateViewModel,
        getModelDropDown,
        getLevelDropDown,
        updateClassification,
        getClassificationLevels,
        getLevelEntrys,
        updateLevelEntrysDisplayOrder,
        updateDatas,
        updateCSVFile,
        getEntry,
        updateEntry,
        deleteEntry,
        createModel,
        createEntry,
        getKeywordLinks,
        getIctPlanVersions,
        getIctPlanDetails,
        createRoadmapLink,
        createStrategyLink,
        updateRoadmapKeywordLink,
        updateStrategyKeywordLink,
        getFusionService,
        getFusionServiceEntry,
        getFusionCodeId,
        getFusionEntrysCsv,
        deleteKeywordLink,
        getKeywordLink,
        getUpdateDataLevels,
        getSurveys,
        getSurvey,
        getSurveyCategory,
        getSurveyStatistic,
        postDeleteSurvey,
        postUpdateSurvey,
        postCreateSurvey,
        getSurveyQuestionOptions,
        getSurveyDetail,
        postUpdateSurveyDetail,
        postCreateSurveyDetail,
        deleteDetailsUtilizationmaps,
        postCreateDetailUtilizationmaps,
        postUpdateDetailUtilizationmaps,
        postCreateMaintenance,
        getPopularityEntry,
        getStandardStructureDataDashboard,
        getStandardVariationTrend,
        getUserActivity,
        getDataReport,
        getVisitorAffiliation,
        getPurpose,
        getPopularityEntrys,
        getPurposeCsv,
        getStdVariationTrendCsv,
        getUserActivityCsv,
        getVisitorAffiliationCsv,
        getPopularityEntrysCsv,
        getDataReportCsv,
        postGetCodes,
        postGetCode,
        postCreateCode,
        postUpdateCode,
        postUpdateCodeDisplayOrder,
        postDeleteCode,
        getDownloadCommonFile,
        getPDFViewerCommonFile
    };
};
