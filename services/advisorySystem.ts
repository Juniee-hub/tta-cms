import {
    GetCompsResponse,
    GetCompLogResponse,
    GetCompAppResponse,
    GetCompManagersResponse,
    GetCompManagerResponse,
    GetChangeManagerResponse,
    GetExpertsResponse,
    GetExpertLogResponse,
    GetExpertAppResponse,
    GetAllMainCateResponse,
    GetAdminsResponse,
    GetUserInfoAuditLogsResponse,
    GetSchedulesResponse,
    SchedulesDetails,
    GetSelectCompCnstListResponse,
    GetCnsutCompListResponse,
    GetCnsutAppResponse,
    GetTotalExpertsListResponse,
    GetExpertsListResponse
} from '@/types/advisorySystem/types';
import {
    GetCompsRequestDTO,
    GetCompIdRequestDTO,
    DownloadExcelRequestDTO,
    GetCompManagersRequestDTO,
    GetCompManagerRequestDTO,
    UpdateCompManagerStatusRequestDTO,
    DownloadExcelCompManagerRequestDTO,
    GetExpertsRequestDTO,
    GetExpertIdRequestDTO,
    GetAllMainCateRequestDTO,
    UpdateExpertStatusRequestDTO,
    UpdateExpertAdditionalInfoRequestDTO,
    DownloadExcelExpertRequestDTO,
    GetAdminsRequestDTO,
    CreateAdminTransferRequestDTO,
    GetUserInfoAuditLogsRequestDTO,
    GetSchedulesRequestDTO,
    GetSchedulesDetailRequestDTO,
    GetSelectCompCnstListRequestDTO,
    CreateScheduleRequestDTO,
    GetCnsutCompListRequestDTO,
    GetCnsutExpertsRequestDTO,
    GetCnsutAppRequestDTO
} from '@/types/advisorySystem/parameters';
import { useApi } from './apiServiceAdvisorySystem';

export const useApiAdvisorySystem = () => {
    const { postData, getData, getImageFile } = useApi();

    // 회원관리-기업
    const postGetComps = async (request: GetCompsRequestDTO, page = 0, size = 20): Promise<GetCompsResponse> => {
        const url = `/api/v1/cnsut/cms/companies/get-comps?page=${page}&size=${size}`;
        return postData<GetCompsResponse>(url, request);
    };

    const postCompDownloadExcel = async (request: DownloadExcelRequestDTO): Promise<Blob> => {
        const url = `/api/v1/cnsut/cms/companies/download-excel`;
        return postData<Blob>(url, request);
    };

    const postGetCompLog = async (request: GetCompIdRequestDTO, page = 0, size = 10): Promise<GetCompLogResponse> => {
        const url = `/api/v1/cnsut/cms/companies/get-comp-log?page=${page}&size=${size}`;
        return postData<GetCompLogResponse>(url, request);
    };

    const postGetCompApp = async (request: GetCompIdRequestDTO): Promise<GetCompAppResponse> => {
        const url = `/api/v1/cnsut/cms/companies/get-comp-app`;
        return postData<GetCompAppResponse>(url, request);
    };
    
    const postUpdateCompStatus = async (request: GetCompIdRequestDTO) => {
        const url = `/api/v1/cnsut/cms/companies/update-comp-status`;
        return postData<any>(url, request);
    };

    // 회원관리-기업담당자
    const postGetCompManagers = async (request: GetCompManagersRequestDTO, page = 0, size = 20): Promise<GetCompManagersResponse> => {
        const url = `/api/v1/cnsut/cms/companies/get-managers?page=${page}&size=${size}`;
        return postData<GetCompManagersResponse>(url, request);
    };

    const postGetCompManager = async (request: GetCompManagerRequestDTO): Promise<GetCompManagerResponse> => {
        const url = `/api/v1/cnsut/cms/companies/get-manager`;
        return postData<GetCompManagerResponse>(url, request);
    };

    const postUpdateCompManagerStatus = async (request: UpdateCompManagerStatusRequestDTO) => {
        const url = `/api/v1/cnsut/cms/companies/update-manager-status`;
        return postData<any>(url, request);
    };
    
    const postGetChangeManager = async (request: GetCompManagerRequestDTO): Promise<GetChangeManagerResponse> => {
        const url = `/api/v1/cnsut/cms/companies/get-chageManager`;
        return postData<GetChangeManagerResponse>(url, request);
    };
    
    const postUpdateChangeManagerStatus = async (request: UpdateCompManagerStatusRequestDTO) => {
        const url = `/api/v1/cnsut/cms/companies/update-changeManager-status`;
        return postData<any>(url, request);
    };

    const postCompManagerDownloadExcel = async (request: DownloadExcelCompManagerRequestDTO): Promise<Blob> => {
        const url = `/api/v1/cnsut/cms/companies/download-units-excel`;
        return postData<Blob>(url, request);
    };

    // 회원관리-전문가
    const postGetExperts = async (request: GetExpertsRequestDTO, page = 0, size = 20): Promise<GetExpertsResponse> => {
        const url = `/api/v1/cnsut/cms/experts/get-experts?page=${page}&size=${size}`;
        return postData<GetExpertsResponse>(url, request);
    };

    const postGetExpertLog = async (request: GetExpertIdRequestDTO, page = 0, size = 10): Promise<GetExpertLogResponse> => {
        const url = `/api/v1/cnsut/cms/experts/get-expert-log?page=${page}&size=${size}`;
        return postData<GetExpertLogResponse>(url, request);
    };

    const postGetExpertApp = async (request: GetExpertIdRequestDTO): Promise<GetExpertAppResponse> => {
        const url = `/api/v1/cnsut/cms/experts/get-expert-app`;
        return postData<GetExpertAppResponse>(url, request);
    };

    const postGetAllMainCate = async (request: GetAllMainCateRequestDTO): Promise<GetAllMainCateResponse> => {
        const url = `/api/v1/cnsut/cms/experts/get-all-main-cate`;
        return postData<GetAllMainCateResponse>(url, request);
    };

    const postUpdateExpertStatus = async (request: UpdateExpertStatusRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/experts/update-expert-status`;
        return postData<any>(url, request);
    };

    const postUpdateExpertAdditionalInfo = async (request: UpdateExpertAdditionalInfoRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/experts/update-expert-info`;
        return postData<any>(url, request);
    };

    const postExpertDownloadExcel = async (request: DownloadExcelExpertRequestDTO): Promise<Blob> => {
        const url = `/api/v1/cnsut/cms/experts/download-excel`;
        return postData<Blob>(url, request);
    };

    // 회원관리-관리자
    const postGetAdmins = async (request: GetAdminsRequestDTO, page = 0, size = 20): Promise<GetAdminsResponse> => {
        const url = `/api/v1/cnsut/cms/admins/get-admins?page=${page}&size=${size}`;
        return postData<GetAdminsResponse>(url, request);
    };
    
    const postCreateAdminTransfer = async (request: CreateAdminTransferRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/admins/create-admin-transfer`;
        return postData<any>(url, request);
    };
    
    // 회원관리-개인정보 열람이력 목록 조회
    const postGetUserInfoAuditLogs = async (request: GetUserInfoAuditLogsRequestDTO, page = 0, size = 20): Promise<GetUserInfoAuditLogsResponse> => {
        const url = `/api/v1/cnsut/cms/users/get-user-info-audit-logs?page=${page}&size=${size}`;
        return postData<GetUserInfoAuditLogsResponse>(url, request);
    };

    // 자문관리-자문일정
    const postGetSchedules = async (request: GetSchedulesRequestDTO, page = 0, size = 20): Promise<GetSchedulesResponse> => {
        const url = `/api/v1/cnsut/cms/schedules/get-schedules?page=${page}&size=${size}`;
        return postData<GetSchedulesResponse>(url, request);
    };
    
    const postGetSchedulesDetail = async (request: GetSchedulesDetailRequestDTO): Promise<Array<SchedulesDetails>> => {
        const url = `/api/v1/cnsut/cms/schedules/get-schedules-detail`;
        return postData<Array<SchedulesDetails>>(url, request);
    };

    const postGetCnsutCompList = async (request:GetCnsutCompListRequestDTO, page = 0, size = 20): Promise<GetCnsutCompListResponse> => {
        const url = `/api/v1/cnsut/cms/schedules/get-cnsutCompList?page=${page}&size=${size}`;
        return postData<GetCnsutCompListResponse>(url, request);
    };

    const postGetSelectCompCnstList = async (request: GetSelectCompCnstListRequestDTO, page = 0, size = 20): Promise<GetSelectCompCnstListResponse> => {
        const url = `/api/v1/cnsut/cms/schedules/get-selectCompCnstList?page=${page}&size=${size}`;
        return postData<GetSelectCompCnstListResponse>(url, request);
    };

    const postCreateSchedule = async (request: CreateScheduleRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/schedules/create-schedule`;
        return postData<any>(url, request);
    };

    const postGetCnsutApp = async (request: GetCnsutAppRequestDTO, page = 0, size = 20): Promise<GetCnsutAppResponse> => {
        const url = `/api/v1/cnsut/cms/consultations/get-cnsuts-app?page=${page}&size=${size}`;
        return postData<GetCnsutAppResponse>(url, request);
    };

    const postGetCnsutExperts = async (request: GetCnsutExpertsRequestDTO, page = 0, size = 20): Promise<GetTotalExpertsListResponse> => {
        const url = `/api/v1/cnsut/consultations/get-experts?page=${page}&size=${size}`;
        return postData<GetTotalExpertsListResponse>(url, request);
    };

    const postGetRecognizedExperts = async (request: GetCnsutExpertsRequestDTO, page = 0, size = 20): Promise<GetExpertsListResponse> => {
        const url = `/api/v1/cnsut/consultations/get-recognized-experts?page=${page}&size=${size}`;
        return postData<GetExpertsListResponse>(url, request);
    };

    // const postUpdateDetailUtilizationmaps = async (file: File, reqDTO: UtilizationmapsDetailUpdateDTORequest): Promise<any> => {
    //     const formData = createFormData(file, reqDTO, "file");
    //     return postData<any>('/api/v1/strategy/cms/utilizationmaps/details/update-detail', formData, 'multipart/form-data');
    // };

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

    return {
        getImageFile,
        postGetComps,
        postCompDownloadExcel,
        postGetCompLog,
        postGetCompApp,
        postUpdateCompStatus,
        postGetCompManagers,
        postGetCompManager,
        postUpdateCompManagerStatus,
        postGetChangeManager,
        postUpdateChangeManagerStatus,
        postCompManagerDownloadExcel,
        postGetExperts,
        postGetExpertLog,
        postGetExpertApp,
        postGetAllMainCate,
        postUpdateExpertStatus,
        postUpdateExpertAdditionalInfo,
        postExpertDownloadExcel,
        postGetAdmins,
        postCreateAdminTransfer,
        postGetUserInfoAuditLogs,
        postGetSchedules,
        postGetSchedulesDetail,
        postGetCnsutCompList,
        postGetSelectCompCnstList,
        postCreateSchedule,
        postGetCnsutApp,
        postGetCnsutExperts,
        postGetRecognizedExperts
    };
};


