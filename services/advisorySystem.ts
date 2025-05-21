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
    GetScheduleResponse,
    SchedulesDetails,
    GetSelectCompCnstListResponse,
    GetCnsutCompListResponse,
    GetCnsutAppResponse,
    GetTotalExpertsListResponse,
    GetExpertsListResponse,
    GetCnsutAppDetailResponse,
    GetCnsutCompDetailResponse,
    GetAdminManagersResponse,
    GetCnsutMngResponse,
    GetCnsutSchedulesResponse,
    GetCaseManagementResponse,
    GetCnsutResultRequestDTOResponse,
    GetCnsutApplicationForm,
    CnsutExpertsResultResponse,
    GetCnsutChangeManagerResponse,
    GetInterruptionCnsutResponse,
    GetInterruptionCnsutDetailResponse,
    GetTechCatesResponse,
    GetTechCateDetailResponse,
    GetMainCatesResponse,
    GetMainCateDetailResponse,
    GetsubCatesResponse,
    GetSubCateDetailResponse,
    GetSurveysResponse,
    GetSurveyResponse,
    GetSurveyItemsResponse,
    GetSurveyItemResponse,
    GetCaseResponse,
    GetNoticesResponse,
    GetNoticeResponse,
    GetDataRoomResponse,
    GetRepositoryLinkResponse,
    GetDataRoomDetailResponse,
    GetCodeInfosResponse,
    GetMembersResponse,
    GetUnsubscribeMembersResponse,
    GetAutoSendingMailsResponse,
    GetAutoSendingMailResponse,
    GetPopupWindowResponse,
    GetPopupWindowDetailResponse,
    GetBannersResponse,
    GetBannerResponse,
    GetSchedulesStatisticsResponse,
    GetCnsutsAppStatisticsResponse,
    GetRegionStatisticsResponse,
    GetFAQsResponse,
    GetMailTemplatesResponse,
    GetAdminInfoResponse,
    GetContentsResponse,
    GetContentResponse,
    GetFAQResponse,
    GetQnAsResponse,
    GetQnAResponse,
    GetCnsutsStatisticsResponse,
    GetSurveysStatisticsResponse,
    GetMainManagersResponse,
    GetMainManagerResponse,
    GetPoliciesResponse,
    GetPolicyResponse,
    GetCodesResponse,
    GetMenusResponse,
    GetCnsutUserStatisticsResponse,
    GetCnsutVisitStatisticsResponse,
    GetCnsutMenuStatisticsResponse,
    GetStatisticsMenusResponse,
    GetEventsResponse,
    GetEventResponse,
    GetCompUsersResponse,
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
    UpdateScheduleRequestDTO,
    GetCnsutCompListRequestDTO,
    GetCnsutExpertsRequestDTO,
    GetCnsutAppRequestDTO,
    CnsutIdRequestDTO,
    UpdateCnsutStatusRequestDTO,
    UpdateCnsutSchedulesRequestDTO,
    CreateCnsutMngRequestDTO,
    GetCnsutResultRequestDTO,
    CnsutRsltRequestDTO,
    ExpertRsltIdRequestDTO,
    CorpRsltIdRequestDTO,
    AdminOpinionRequestDTO,
    GetInterruptionCnsutRequestDTO,
    GetTechCatesRequestDTO,
    GetTechCateDetailRequestDTO,
    UpdateTechCateDetailRequestDTO,
    CreateTechCateDetailRequestDTO,
    GetMainCatesRequestDTO,
    UpdateMainCateDisplayOrderRequestDTO,
    UpdateMainCateRequestDTO,
    CreateMainCateRequestDTO,
    GetSubCatesRequestDTO,
    UpdateSubCateRequestDTO,
    CreateSubCateRequestDTO,
    GetCaseManagementRequestDTO,
    UpdateCaseOrderRequestDTO,
    GetSurveysRequestDTO,
    GetSurveyRequestDTO,
    UpdateSurveyRequestDTO,
    CreateSurveyRequestDTO,
    GetSurveyItemsRequestDTO,
    SurveyItemRequestDTO,
    UpdateSurveyItemRequestDTO,
    GetCaseRequestDTO,
    UpdateCaseRequestDTO,
    DeleteCaseRequestDTO,
    GetNoticesRequestDTO,
    GetNoticeRequestDTO,
    DeleteNoticeRequestDTO,
    UpdateNoticeRequestDTO,
    CreateNoticeRequestDTO,
    CreateSurveyItemRequestDTO,
    GetDataRoomRequestDTO,
    GetRepositoryLinkRequestDTO,
    UpdateRepositoryLinkRequestDTO,
    GetDataRoomDetailRequestDTO,
    GetCodeInfosRequestDTO,
    UpdateRepositoryRequestDTO,
    CreateRepositoryRequestDTO,
    GetMembersRequestDTO,
    GetMailTemplatesRequestDTO,
    GetUnsubscribeMembersRequestDTO,
    UpdateUnsubscribeRequestDTO,
    GetAutoSendingMailsRequestDTO,
    GetAutoSendingMailRequestDTO,
    GetPopupWindowRequestDTO,
    UpdatePopupWindowRequestDTO,
    CreatePopupWindowRequestDTO,
    DeletePopupWindowRequestDTO,
    GetPopupWindowDetailRequestDTO,
    GetBannersRequestDTO,
    CreateBannerRequestDTO,
    DeleteBannerRequestDTO,
    UpdateBannerRequestDTO,
    GetBannerRequestDTO,
    GetSchedulesStatisticsRequestDTO,
    CreateAdvContentRequestDTO,
    CreateCaseRequestDTO,
    GetFAQsRequest,
    GetQnAsRequest,
    CreateFAQsRequest,
    DeleteFAQsRequest,
    UpdateFAQsRequest,
    GetContentRequestDTO,
    GetCnsutsAppStatisticsRequestDTO,
    CnsutsExcelRequestDTO,
    DownloadCnsutsRequest,
    DownloadCompRsltsRequest,
    DownloadSurveyResponseRequest,
    DownloadExpertRsltsRequest,
    GetFAQRequest,
    GetQnARequest,
    DeleteQnARequest,
    CreateQnARequest,
    UpdateQnARequest,
    GetCnsutsStatisticsRequest,
    GetSurveysStatisticsRequest,
    GetMainManagersRequest,
    GetMainManagerRequest,
    DeleteMainManagerRequest,
    GetPoliciesRequest,
    GetPolicyRequest,
    CreatePolicyRequest,
    DeletePolicyRequest,
    UpdatePolicyRequest,
    UpdateCodeDisplayOrderRequest,
    DeleteCodeRequest,
    CreateCodeRequest,
    UpdateCodeRequest,
    DeleteMenuRequest,
    UpdateMenuRequest,
    CreateMenuRequest,
    UpdateMenuDisplayOrderRequest,
    GetCnsutStatisticsRequestDTO,
    UpdateMainManagerRequest,
    CreateMainManagerRequest,
    GetCnsutStatisticsMenuRequestDTO,
    DeleteMailTemplateRequest,
    UpdateMailTemplateRequest,
    GetMailTemplateRequest,
    CreateMailTemplateRequest,
    SendMailsRequest,
    UpdateCnsutMngRequestDTO,
    DeleteSurveyRequestDTO,
    DeleteSurveyItemRequestDTO,
    GetScheduleRequestDTO,
    DeleteCnsutSchedulesRequestDTO,
    GetEventsRequestDTO,
    GetEventRequestDTO,
    CreateEventRequestDTO,
    UpdateEventRequestDTO,
    DeleteEventRequestDTO,
    UpdateExpertManagerStatusRequestDTO,
    UpdateCnsutAppRequestDTO,
    UpdateCompCnsutRsltRequestDTO,
    UpdateExpertsCnsutRsltRequestDTO,
} from '@/types/advisorySystem/parameters';
import { useApi } from './apiServiceAdvisorySystem';
import { B } from '@fullcalendar/core/internal-common';

interface BlobResponse {
    blob: Blob;
    fileName: string;
}

interface PDFResponse {
    data: Blob;
    headers: Headers | any;
    filename: string;
}

export const useApiAdvisorySystem = () => {
    const { postData, getImageFile, postBlobData, getCSVData, getBlobFile, getPdfFile, postPdfFile } = useApi();

    // 회원관리-기업
    const postGetComps = async (request: GetCompsRequestDTO, page = 0, size = 20): Promise<GetCompsResponse> => {
        const url = `/api/v1/cnsut/cms/companies/get-comps?page=${page}&size=${size}`;
        return postData<GetCompsResponse>(url, request);
    };

    ///api/v1/cnsut/cms/companies/get-comp-users
    const postGetCompUsers = async (request: {compId: number}, page = 0, size = 20): Promise<GetCompUsersResponse[]> => {
        const url = `/api/v1/cnsut/cms/companies/get-comp-users?page=${page}&size=${size}`;
        return postData<GetCompUsersResponse[]>(url, request);
    };

    const postCompDownloadExcel = async (request: DownloadExcelRequestDTO): Promise<BlobResponse> => {
        const url = `/api/v1/cnsut/cms/companies/download-excel`;
        return postBlobData<BlobResponse>(url, request);
    };

    const getCompDownloadBusinessRegistrationCertificate = async (compId: number): Promise<BlobResponse> => {
        const url = `/api/v1/cnsut/cms/companies/${compId}`;
        return getBlobFile<BlobResponse>(url);
    };

    const getCompPDFViewerBusinessRegistrationCertificate = async (compId: number, onProgress: (progress: number) => void, signal?: AbortSignal): Promise<PDFResponse> => {
        const url = `/api/v1/cnsut/cms/companies/${compId}`;
        return getPdfFile<PDFResponse>(url, undefined, onProgress, signal);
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

    ///api/v1/cnsut/cms/experts/update-manager-status
    const postUpdateExpertManagerStatus = async (request: UpdateExpertManagerStatusRequestDTO) => {
        const url = `/api/v1/cnsut/cms/experts/update-manager-status`;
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

    const postCompManagerDownloadExcel = async (request: DownloadExcelCompManagerRequestDTO): Promise<BlobResponse> => {
        const url = `/api/v1/cnsut/cms/companies/download-units-excel`;
        return postBlobData<BlobResponse>(url, request);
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

    const postGetAllMainCate = async (request: GetAllMainCateRequestDTO | {}): Promise<GetAllMainCateResponse[]> => {
        const url = `/api/v1/cnsut/cms/experts/get-all-main-cate`;
        return postData<GetAllMainCateResponse[]>(url, request);
    };

    const postUpdateExpertStatus = async (request: UpdateExpertStatusRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/experts/update-expert-status`;
        return postData<any>(url, request);
    };

    const postUpdateExpertAdditionalInfo = async (request: UpdateExpertAdditionalInfoRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/experts/update-expert-info`;
        return postData<any>(url, request);
    };

    const postExpertDownloadExcel = async (request: DownloadExcelExpertRequestDTO): Promise<BlobResponse> => {
        const url = `/api/v1/cnsut/cms/experts/download-excel`;
        return postBlobData<BlobResponse>(url, request);
    };

    // 회원관리-관리자
    const postGetAdmins = async (request: GetAdminsRequestDTO, page = 0, size = 20): Promise<GetAdminsResponse> => {
        const url = `/api/v1/cnsut/cms/admins/get-admins?page=${page}&size=${size}`;
        return postData<GetAdminsResponse>(url, request);
    };

    const postGetAdminsAll = async (request: GetAdminsRequestDTO): Promise<GetAdminsResponse> => {
        const url = `/api/v1/cnsut/cms/admins/get-admins`;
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

    const postGetSchedule = async (request: GetScheduleRequestDTO): Promise<GetScheduleResponse> => {
        const url = `/api/v1/cnsut/cms/schedules/get-schedule`;
        return postData<GetScheduleResponse>(url, request);
    };

    const postGetSchedulesDetail = async (request: GetSchedulesDetailRequestDTO, page = 0, size = 10): Promise<SchedulesDetails> => {
        const url = `/api/v1/cnsut/cms/schedules/get-schedules-detail?page=${page}&size=${size}`;
        return postData<SchedulesDetails>(url, request);
    };

    const postGetCnsutCompList = async (request: GetCnsutCompListRequestDTO, page = 0, size = 20): Promise<GetCnsutCompListResponse> => {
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

    const postUpdateSchedule = async (request: UpdateScheduleRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/consultations/update-schedule`;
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

    const postGetSchedulesStatistics = async (request: GetSchedulesStatisticsRequestDTO): Promise<GetSchedulesStatisticsResponse> => {
        const url = `/api/v1/cnsut/cms/schedules/get-schedules-statistics`;
        return postData<GetSchedulesStatisticsResponse>(url, request);
    };

    const postSchedulesDownloadPDF = async (request: GetSchedulesStatisticsRequestDTO): Promise<BlobResponse> => {
        const url = `/api/v1/cnsut/cms/schedules/download-pdf`;
        return postBlobData<BlobResponse>(url, request);
    };

    const postSchedulesDownloadExcel = async (request: GetSchedulesStatisticsRequestDTO): Promise<BlobResponse> => {
        const url = `/api/v1/cnsut/cms/schedules/download-excel`;
        return postBlobData<BlobResponse>(url, request);
    };

    // 자문관리-신청자문관리
    const postDownloadCnsutUnitExcel = async (request: CnsutIdRequestDTO): Promise<BlobResponse> => {
        const url = `/api/v1/cnsut/cms/consultations/download-cnsuts-unit-excel`;
        return postBlobData<BlobResponse>(url, request);
    };

    const postGetCnsutAppDetail = async (request: CnsutIdRequestDTO): Promise<GetCnsutAppDetailResponse> => {
        const url = `/api/v1/cnsut/cms/consultations/get-cnsut-app`;
        return postData<GetCnsutAppDetailResponse>(url, request);
    };

    const postUpdateCnsutStatus = async (request: UpdateCnsutStatusRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/consultations/update-cnsut-status`;
        return postData<any>(url, request);
    };

    const postDownloadCnsutExcel = async (request: CnsutsExcelRequestDTO): Promise<BlobResponse> => {
        const url = `/api/v1/cnsut/cms/consultations/download-cnsuts-excel`;
        return postBlobData<BlobResponse>(url, request);
    };

    const postDownloadCnsutCompExcel = async (request: CnsutIdRequestDTO): Promise<BlobResponse> => {
        const url = `/api/v1/cnsut/cms/consultations/download-cnsuts-comp-excel`;
        return postBlobData<BlobResponse>(url, request);
    };

    const postGetCnsutCompDetail = async (request: CnsutIdRequestDTO): Promise<GetCnsutCompDetailResponse> => {
        const url = `/api/v1/cnsut/cms/consultations/get-comp`;
        return postData<GetCnsutCompDetailResponse>(url, request);
    };

    const postGetAdminManagers = async (request: any = {}): Promise<GetAdminManagersResponse[]> => {
        const url = `/api/v1/cnsut/cms/admins/get-managers`;
        return postData<GetAdminManagersResponse[]>(url, request);
    };

    const postGetCnsutMng = async (request: CnsutIdRequestDTO): Promise<GetCnsutMngResponse> => {
        const url = `/api/v1/cnsut/cms/consultations/get-cnsut-mng`;
        return postData<GetCnsutMngResponse>(url, request);
    };

    const postGetCnsutSchedules = async (request: CnsutIdRequestDTO, page = 0, size = 20): Promise<GetCnsutSchedulesResponse> => {
        const url = `/api/v1/cnsut/cms/schedules/get-cnsut-schedules?page=${page}&size=${size}`;
        return postData<GetCnsutSchedulesResponse>(url, request);
    };

    const postUpdateCnsutSchedules = async (request: UpdateCnsutSchedulesRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/schedules/update-schedule`;
        return postData<any>(url, request);
    };

    const postDeleteCnsutSchedules = async (request: DeleteCnsutSchedulesRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/schedules/delete-schedule`;
        return postData<any>(url, request);
    };

    // 행사 일정 목록 관련 신규 API
    const postGetEvents = async (request: GetEventsRequestDTO, page = 0, size = 20): Promise<GetEventsResponse> => {
        const url = `/api/v1/cnsut/cms/schedules/get-events?page=${page}&size=${size}`;
        return postData<GetEventsResponse>(url, request);
    };

    const postGetEvent = async (request: GetEventRequestDTO): Promise<GetEventResponse> => {
        const url = `/api/v1/cnsut/cms/schedules/get-event`
        return postData<GetEventResponse>(url, request)
    }

    const postCreateEvent = async (request: CreateEventRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/schedules/create-event`
        return postData<any>(url, request)
    }

    const postUpdateEvent = async (request: UpdateEventRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/schedules/update-event`
        return postData<any>(url, request)
    }

    const postDeleteEvent = async (request: DeleteEventRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/schedules/delete-event`
        return postData<any>(url, request)
    }

    const postCreateCnsutMng = async (reqDTO: CreateCnsutMngRequestDTO, file?: File): Promise<any> => {
        // Create FormData
        const formData = new FormData();

        // Append the file
        if (file) {
            formData.append('files', file);
        } else {
            // 파일이 없으면 빈 파일을 FormData에 추가
            const emptyFile = new Blob([], { type: 'application/octet-stream' }); // 빈 Blob 객체 생성
            formData.append('files', emptyFile, 'empty-file'); // 'empty-file'은 파일 이름으로 사용 가능
        }

        // Append the request DTO as a string
        formData.append('reqDTO', new Blob([JSON.stringify(reqDTO)], { type: 'application/json' }));

        // // Append the request userDetails as a string
        // formData.append('userDetails', JSON.stringify(userDetails));

        // Send the POST request
        return postData<any>('/api/v1/cnsut/cms/consultations/create-cnsut-mng', formData, 'multipart/form-data');
    };

    const postUpdateCnsutApp = async (request: UpdateCnsutAppRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/consultations/update-cnsut-app`;
        return postData<any>(url, request);
    };

    const postUpdateCnsutMng = async (request: UpdateCnsutMngRequestDTO, file: File[] | File | null): Promise<any> => {
        const url = `/api/v1/cnsut/cms/consultations/update-cnsut-mng`;
        const formData = createFormData(file, request, "files");
        return postData<any>(url, formData, 'multipart/form-data');
    };

    // 자문관리 - 자문결과관리
    const postGetCnsutResult = async (request: GetCnsutResultRequestDTO, page = 0, size = 20): Promise<GetCnsutResultRequestDTOResponse> => {
        const url = `/api/v1/cnsut/cms/consultations/get-rslts?page=${page}&size=${size}`;
        return postData<GetCnsutResultRequestDTOResponse>(url, request);
    };

    const postUpdateCompCnsutRslt = async (request: UpdateCompCnsutRsltRequestDTO, participantFiles?: File[], etcFiles?: File[]): Promise<any> => {
        const url = `/api/v1/cnsut/cms/consultations/update-comp-cnsut-rslt`;
        const emptyFile = new Blob([], { type: 'application/octet-stream' });
        const formData = createFormData(participantFiles ? participantFiles : null, request, "participantFiles");
        if(etcFiles){
            if(Array.isArray(etcFiles)) {
                etcFiles.forEach(file => {
                    formData.append('etcFiles', file);
                });
            } else {
                formData.append('etcFiles', etcFiles);
            }
        }else{
            formData.append('etcFiles', emptyFile, 'empty-file');
        }
        
        return postData<any>(url, formData, 'multipart/form-data');
    };

    // /api/v1/cnsut/cms/consultations/update-experts-cnsut-rslt

    const postUpdateExpertsCnsutRslt = async (request: UpdateExpertsCnsutRsltRequestDTO, file?: File): Promise<any> => {
        const url = `/api/v1/cnsut/cms/consultations/update-experts-cnsut-rslt`;
        const formData = createFormData(file ? file : null, request, "files");
        return postData<any>(url, formData, 'multipart/form-data');
    }

    const postDownloadCnsutResultExcel = async (request: GetCnsutResultRequestDTO): Promise<BlobResponse> => {
        const url = `/api/v1/cnsut/cms/consultations/download-rslts-excel`;
        return postBlobData<BlobResponse>(url, request);
    };

    const postGetCnsutApplicationForm = async (request: CnsutIdRequestDTO): Promise<GetCnsutApplicationForm[]> => {
        const url = `/api/v1/cnsut/cms/consultations/get-cnsut-application-form`;
        return postData<GetCnsutApplicationForm[]>(url, request);
    };

    const postDownloadExpertsResultExcel = async (request: CnsutRsltRequestDTO): Promise<BlobResponse> => {
        const url = `/api/v1/cnsut/cms/consultations/download-experts-rslt-excel`;
        return postBlobData<BlobResponse>(url, request);
    };

    const postGetCnsutExpertsRslt = async (request: CnsutRsltRequestDTO): Promise<CnsutExpertsResultResponse[]> => {
        const url = `/api/v1/cnsut/cms/consultations/get-experts-cnsut-rslt`;
        return postData<CnsutExpertsResultResponse[]>(url, request);
    };

    const getDownloadCnsutExpertsRsltFile = async (fileid: number): Promise<BlobResponse> => {
        const url = `/api/v1/cnsut/cms/consultations/file/download/${fileid}`;
        return getCSVData<BlobResponse>(url);
    };

    const getPDFViewerCnsutExpertsRsltFile = async (fileid: number, onProgress: (progress: number) => void, signal?: AbortSignal): Promise<PDFResponse> => {
        const url = `/api/v1/cnsut/cms/consultations/file/download/${fileid}`;
        return getPdfFile<PDFResponse>(url, undefined, onProgress, signal);
    };

    const getDownloadCnsutExpertsCertificationFile = async (fileid: number): Promise<BlobResponse> => {
        const url = `/api/v1/cnsut/cms/consultations/file/expert/download/${fileid}`;
        return getCSVData<BlobResponse>(url);
    };

    const getPDFViewerCnsutExpertsCertificationFile = async (fileid: number, onProgress: (progress: number) => void, signal?: AbortSignal): Promise<PDFResponse> => {
        const url = `/api/v1/cnsut/cms/consultations/file/expert/download/${fileid}`;
        return getPdfFile<PDFResponse>(url, undefined, onProgress, signal);
    };


    const getDownloadCnsutExpertsFile = async (fileid: number): Promise<BlobResponse> => {
        const url = `/api/v1/cnsut/cms/consultations/file/expert/download/${fileid}`;
        return getCSVData<BlobResponse>(url);
    };

    const getPDFViewerCnsutExpertsFile = async (fileid: number, onProgress: (progress: number) => void, signal?: AbortSignal): Promise<PDFResponse> => {
        const url = `/api/v1/cnsut/cms/consultations/file/expert/download/${fileid}`;
        return getPdfFile<PDFResponse>(url, undefined, onProgress, signal);
    };

    const postDownloadCnsutExpertsCertification = async (request: CnsutIdRequestDTO): Promise<BlobResponse> => {
        const url = `/api/v1/cnsut/cms/consultations/file/download-certification`;
        return postBlobData<BlobResponse>(url, request);
    };

    //  /api/v1/cms/files/download/{type}/{id} : common 파일 다운로드
    const getDownloadCommonFile = async (type: string, id: number): Promise<BlobResponse> => {
        const url = `/api/v1/cms/files/download/${type}/${id}`;
        return getBlobFile<BlobResponse>(url);
    };

    const getPDFViewerCommonFile = async (type: string, id: number, onProgress: (progress: number) => void, signal?: AbortSignal): Promise<PDFResponse> => {
        const url = `/api/v1/cms/files/download/${type}/${id}`;
        return getPdfFile<PDFResponse>(url, undefined, onProgress, signal);
    };

    const getDownloadCnsutCompanyFile = async (fileid: number): Promise<BlobResponse> => {
        const url = `/api/v1/cnsut/cms/consultations/file/company/download/${fileid}`;
        return getCSVData<BlobResponse>(url);
    };

    const getPDFViewerCnsutCompanyFile = async (fileid: number, onProgress: (progress: number) => void, signal?: AbortSignal): Promise<PDFResponse> => {
        const url = `/api/v1/cnsut/cms/consultations/file/company/download/${fileid}`;
        return getPdfFile<PDFResponse>(url, undefined, onProgress, signal);
    };

    const postDownloadCnsutCertification = async (request: CnsutIdRequestDTO): Promise<BlobResponse> => {
        const url = `/api/v1/cnsut/cms/consultations/file/download-certification`;
        return postBlobData<BlobResponse>(url, request);
    };

    const postPDFViewerCnsutExpertsCertification = async (request: CnsutIdRequestDTO, onProgress: (progress: number) => void, signal?: AbortSignal): Promise<PDFResponse> => {
        const url = `/api/v1/cnsut/cms/consultations/file/download-certification`;
        return postPdfFile<PDFResponse>(url, request, undefined, onProgress, signal);
    };

    const postUpdateExpertsCnsutStatus = async (request: ExpertRsltIdRequestDTO): Promise<any[]> => {
        const url = `/api/v1/cnsut/cms/consultations/update-experts-cnsut-status`;
        return postData<any[]>(url, request);
    };

    const postDownloadCompRsltExcel = async (request: CnsutRsltRequestDTO): Promise<BlobResponse> => {
        const url = `/api/v1/cnsut/cms/consultations/download-comp-rslt-excel`;
        return postBlobData<BlobResponse>(url, request);
    };

    const postGetCnsutCompRslt = async (request: CnsutRsltRequestDTO): Promise<CnsutExpertsResultResponse[]> => {
        const url = `/api/v1/cnsut/cms/consultations/get-comp-cnsut-rslt`;
        return postData<CnsutExpertsResultResponse[]>(url, request);
    };

    const postUpdateCompCnsutStatus = async (request: CorpRsltIdRequestDTO): Promise<any[]> => {
        const url = `/api/v1/cnsut/cms/consultations/update-comp-cnsut-status`;
        return postData<any[]>(url, request);
    };

    const postGetCnsutSurvey = async (request: CnsutRsltRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/consultations/get-cnsut-survey`;
        return postData<any>(url, request);
    };

    const postGetAdminOpinion = async (request: CnsutRsltRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/consultations/get-admin-opinion`;
        return postData<any>(url, request);
    };

    const postUpdateAdminOpinion = async (request: AdminOpinionRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/consultations/create-admin-opinion`;
        return postData<any>(url, request);
    };

    const postGetCnsutChangeManager = async (request: CnsutIdRequestDTO): Promise<GetCnsutChangeManagerResponse> => {
        const url = `/api/v1/cnsut/cms/consultations/get-change-manager`;
        return postData<GetCnsutChangeManagerResponse>(url, request);
    };

    const postGetCnsutsAppStatistics = async (request: GetCnsutsAppStatisticsRequestDTO): Promise<GetCnsutsAppStatisticsResponse> => {
        const url = `/api/v1/cnsut/cms/consultations/get-cnsuts-app-statistics`;
        return postData<GetCnsutsAppStatisticsResponse>(url, request);
    };

    const postGetRegionStatistics = async (request: any = {}): Promise<GetRegionStatisticsResponse> => {
        const url = `/api/v1/cnsut/cms/consultations/get-region-statistics`;
        return postData<GetRegionStatisticsResponse>(url, request);
    };

    // 자문관리-중단자문관리
    const postDownloadInterruptionCnsutExcel = async (request: GetInterruptionCnsutRequestDTO): Promise<BlobResponse> => {
        const url = `/api/v1/cnsut/cms/consultations/download-interruption-cnsuts-excel`;
        return postBlobData<BlobResponse>(url, request);
    };

    const postGetInterruptionCnsut = async (request: GetInterruptionCnsutRequestDTO, page = 0, size = 20): Promise<GetInterruptionCnsutResponse> => {
        const url = `/api/v1/cnsut/cms/consultations/get-interruption-cnsuts?page=${page}&size=${size}`;
        return postData<GetInterruptionCnsutResponse>(url, request);
    };

    const postGetInterruptionCnsutDetail = async (request: CnsutIdRequestDTO): Promise<GetInterruptionCnsutDetailResponse[]> => {
        const url = `/api/v1/cnsut/cms/consultations/get-interruption-cnsutDetail`;
        return postData<GetInterruptionCnsutDetailResponse[]>(url, request);
    };

    const postRestoreInterruptionCnsut = async (request: CnsutIdRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/consultations/restore-interruption-cnsut`;
        return postData<any>(url, request);
    };


    const postDownloadSurvey = async (scheduleId: number): Promise<BlobResponse> => {
        const url = `/api/v1/cnsut/cms/consultations/download-survey/${scheduleId}`;
        return getCSVData<BlobResponse>(url);
    };


    // 자문관리-기술분류관리
    const postGetTechCates = async (request: GetTechCatesRequestDTO, page = 0, size = 20): Promise<GetTechCatesResponse> => {
        const url = `/api/v1/cnsut/cms/codes/get-tech-cates?page=${page}&size=${size}`;
        return postData<GetTechCatesResponse>(url, request);
    };

    const postGetTechCateDetail = async (request: GetTechCateDetailRequestDTO): Promise<GetTechCateDetailResponse> => {
        const url = `/api/v1/cnsut/cms/codes/get-tech-cate`;
        return postData<GetTechCateDetailResponse>(url, request);
    };

    const postUpdateTechCate = async (request: UpdateTechCateDetailRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/codes/update-tech-cate`;
        return postData<any>(url, request);
    };

    const postCreateTechCate = async (request: CreateTechCateDetailRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/codes/create-tech-cate`;
        return postData<any>(url, request);
    };

    const postDeleteTechCate = async (request: GetTechCateDetailRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/codes/delete-tech-cate`;
        return postData<any>(url, request);
    };

    const postGetMainCates = async (request: GetMainCatesRequestDTO, page = 0, size = 20): Promise<GetMainCatesResponse> => {
        const url = `/api/v1/cnsut/cms/codes/get-main-cates?page=${page}&size=${size}`;
        return postData<GetMainCatesResponse>(url, request);
    };

    const postUpdateMainCateDisplayOrder = async (request: UpdateMainCateDisplayOrderRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/codes/update-displayOrder`;
        return postData<any>(url, request);
    };

    const postGetMainCate = async (request: GetTechCateDetailRequestDTO): Promise<GetMainCateDetailResponse> => {
        const url = `/api/v1/cnsut/cms/codes/get-main-cate`;
        return postData<GetMainCateDetailResponse>(url, request);
    };

    const postUpdateMainCate = async (request: UpdateMainCateRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/codes/update-main-cate`;
        return postData<any>(url, request);
    };

    const postCreateMainCate = async (request: CreateMainCateRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/codes/create-main-cate`;
        return postData<any>(url, request);
    };

    const postDeleteMainCate = async (request: GetTechCateDetailRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/codes/delete-main-cate`;
        return postData<any>(url, request);
    };

    const postGetSubCates = async (request: GetSubCatesRequestDTO, page = 0, size = 20): Promise<GetsubCatesResponse> => {
        const url = `/api/v1/cnsut/cms/codes/get-sub-cates?page=${page}&size=${size}`;
        return postData<GetsubCatesResponse>(url, request);
    };

    const postGetSubCate = async (request: GetSubCatesRequestDTO): Promise<GetSubCateDetailResponse> => {
        const url = `/api/v1/cnsut/cms/codes/get-sub-cate`;
        return postData<GetSubCateDetailResponse>(url, request);
    };

    const postUpdateSubCate = async (request: UpdateSubCateRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/codes/update-sub-cate`;
        return postData<any>(url, request);
    };

    const postCreateSubCate = async (request: CreateSubCateRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/codes/create-sub-cate`;
        return postData<any>(url, request);
    };

    const postDeleteSubCate = async (request: GetTechCateDetailRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/codes/delete-sub-cate`;
        return postData<any>(url, request);
    };

    //get-banner image
    const getImage = async (url: string): Promise<Blob> => {
        return getImageFile<Blob>(url);
    };

    // 정보관리 - 자문 사례 관리
    const postGetCaseManagement = async (request: GetCaseManagementRequestDTO, page = 0, size = 20): Promise<GetCaseManagementResponse> => {
        const url = `/api/v1/cnsut/cms/cases/get-cases?page=${page}&size=${size}`;
        return postData<GetCaseManagementResponse>(url, request);
    };

    const postUpdateCaseOrder = async (request: UpdateCaseOrderRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/cases/update-case-order`;
        return postData<any>(url, request);
    };

    const postGetCase = async (request: GetCaseRequestDTO): Promise<GetCaseResponse> => {
        const url = `/api/v1/cnsut/cms/cases/get-case`;
        return postData<GetCaseResponse>(url, request);
    };

    const postCreateCase = async (files: File[], request: CreateCaseRequestDTO): Promise<any> => {
        const formData = createFormData(files, request, 'file');
        const url = `/api/v1/cnsut/cms/cases/create-case`;
        return postData<any>(url, formData, 'multipart/form-data');
    };

    const postUpdateCase = async (files: File[], request: UpdateCaseRequestDTO): Promise<any> => {
        const formData = createFormData(files, request, 'file');
        const url = `/api/v1/cnsut/cms/cases/update-case`;
        return postData<any>(url, formData, 'multipart/form-data');
    };

    const postDeleteCase = async (request: DeleteCaseRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/cases/delete-case`;
        return postData<any>(url, request);
    };

    // 정보관리 - 공지사항
    const postGetNotices = async (request: GetNoticesRequestDTO, page = 0, size = 10): Promise<GetNoticesResponse> => {
        const url = `/api/v1/cnsut/cms/boards/get-notices?page=${page}&size=${size}`;
        return postData<GetNoticesResponse>(url, request);
    };

    const postGetNotice = async (request: GetNoticeRequestDTO): Promise<GetNoticeResponse> => {
        const url = `/api/v1/cnsut/cms/boards/get-notice`;
        return postData<GetNoticeResponse>(url, request);
    };

    const postCreateNotice = async (files: File[], request: CreateNoticeRequestDTO): Promise<any> => {
        const formData = createFormData(files, request, 'files');
        const url = `/api/v1/cnsut/cms/boards/create-notice`;
        return postData<any>(url, formData, 'multipart/form-data');
    };

    const postUpdateNotice = async (files: File[], request: UpdateNoticeRequestDTO): Promise<any> => {
        const formData = createFormData(files, request, 'files');
        const url = `/api/v1/cnsut/cms/boards/update-notice`;
        return postData<any>(url, formData, 'multipart/form-data');
    };

    const postDeleteNotice = async (request: DeleteNoticeRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/boards/delete-notice`;
        return postData<any>(url, request);
    };


    // 정보관리 - 자료실
    const postGetDataRoom = async (request: GetDataRoomRequestDTO, page = 0, size = 10): Promise<GetDataRoomResponse> => {
        const url = `/api/v1/cnsut/cms/boards/get-repositorys?page=${page}&size=${size}`;
        return postData<GetDataRoomResponse>(url, request);
    };

    const postGetDataRoomDetail = async (request: GetDataRoomDetailRequestDTO): Promise<GetDataRoomDetailResponse> => {
        const url = `/api/v1/cnsut/cms/boards/get-repository`;
        return postData<GetDataRoomDetailResponse>(url, request);
    };

    const postGetRepositoryLink = async (request: GetRepositoryLinkRequestDTO): Promise<GetRepositoryLinkResponse> => {
        const url = `/api/v1/cnsut/cms/boards/get-repository-link`;
        return postData<GetRepositoryLinkResponse>(url, request);
    };

    const postUpdateRepositoryLink = async (request: UpdateRepositoryLinkRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/boards/update-repository-link`;
        return postData<any>(url, request);
    };

    const postGetCodeInfos = async (request: GetCodeInfosRequestDTO): Promise<GetCodeInfosResponse> => {
        const url = `/api/v1/cnsut/cms/codes/get-code-infos`;
        return postData<GetCodeInfosResponse>(url, request);
    };

    const postCreateRepository = async (files: File[], request: CreateRepositoryRequestDTO): Promise<any> => {
        const formData = createFormData(files, request, 'files');
        const url = `/api/v1/cnsut/cms/boards/create-repository`;
        return postData<any>(url, formData, 'multipart/form-data');
    };

    const postDeleteRepository = async (request: GetDataRoomDetailRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/boards/delete-repository`;
        return postData<any>(url, request);
    };

    const postUpdateRepository = async (files: File[], request: UpdateRepositoryRequestDTO): Promise<any> => {
        const formData = createFormData(files, request, 'files');
        const url = `/api/v1/cnsut/cms/boards/update-repository`;
        return postData<any>(url, formData, 'multipart/form-data');
    };

    // 정보관리 - 팝업창 관리
    const postGetPopupWindow = async (request: GetPopupWindowRequestDTO, page = 0, size = 10): Promise<GetPopupWindowResponse> => {
        const url = `/api/v1/cnsut/cms/popups/get-popups?page=${page}&size=${size}`;
        return postData<GetPopupWindowResponse>(url, request);
    };

    const postGetPopupWindowDetail = async (request: GetPopupWindowDetailRequestDTO): Promise<GetPopupWindowDetailResponse> => {
        const url = `/api/v1/cnsut/cms/popups/get-popup`;
        return postData<GetPopupWindowDetailResponse>(url, request);
    };

    const postCreatePopupWindow = async (files: File[], request: CreatePopupWindowRequestDTO): Promise<any> => {
        const formData = createFormData(files, request, 'files');
        const url = `/api/v1/cnsut/cms/popups/create-popup`;
        return postData<any>(url, formData, 'multipart/form-data');
    };

    const postUpdatePopupWindow = async (files: File[], request: UpdatePopupWindowRequestDTO): Promise<any> => {
        const formData = createFormData(files, request, 'files');
        const url = `/api/v1/cnsut/cms/popups/update-popup`;
        return postData<any>(url, formData, 'multipart/form-data');
    };

    const postDeletePopupWindow = async (request: DeletePopupWindowRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/popups/delete-popup`;
        return postData<any>(url, request);
    };

    const getPopupImage = async (fileId: number): Promise<Blob> => {
        const url = `/api/v1/cnsut/cms/popups/file/${fileId}`;
        return getImageFile<Blob>(url);
    };

    // 정보관리 - 서브배너 관리
    const postGetBanners = async (request: GetBannersRequestDTO, page = 0, size = 10): Promise<GetBannersResponse> => {
        const url = `/api/v1/cnsut/cms/banners/get-banners?page=${page}&size=${size}`;
        return postData<GetBannersResponse>(url, request);
    };

    const postGetBanner = async (request: GetBannerRequestDTO): Promise<GetBannerResponse> => {
        const url = `/api/v1/cnsut/cms/banners/get-banner`;
        return postData<GetBannerResponse>(url, request);
    };

    const postCreateBanner = async (files: File[], request: CreateBannerRequestDTO): Promise<any> => {
        const formData = createFormData(files, request, 'files');
        const url = `/api/v1/cnsut/cms/banners/create-banner`;
        return postData<any>(url, formData, 'multipart/form-data');
    };

    const postUpdateBanner = async (files: File[], request: UpdateBannerRequestDTO): Promise<any> => {
        const formData = createFormData(files, request, 'files');
        const url = `/api/v1/cnsut/cms/banners/update-banner`;
        return postData<any>(url, formData, 'multipart/form-data');
    };

    const postDeleteBanner = async (request: DeleteBannerRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/banners/delete-banner`;
        return postData<any>(url, request);
    };

    // 정보관리 - ICT 표준자문
    const postCreateContent = async (request: CreateAdvContentRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/contents/create-content`;
        return postData<any>(url, request);
    };

    const postGetContents = async (): Promise<GetContentsResponse[]> => {
        const url = `/api/v1/cnsut/cms/contents/get-contents`;
        return postData<GetContentsResponse[]>(url, {});
    };

    const postGetContent = async (request: GetContentRequestDTO): Promise<GetContentResponse> => {
        const url = `/api/v1/cnsut/cms/contents/get-content`;
        return postData<GetContentResponse>(url, request);
    };

    // 정보관리 - 통계조회
    const postGetCnsutUserStatistics = async (request: GetCnsutStatisticsRequestDTO): Promise<GetCnsutUserStatisticsResponse[]> => {
        const url = `/api/v1/cnsut/cms/data/get-cnsut-user-statistics`;
        return postData<GetCnsutUserStatisticsResponse[]>(url, request);
    };

    const postGetCnsutVisitStatistics = async (request: GetCnsutStatisticsRequestDTO): Promise<GetCnsutVisitStatisticsResponse[]> => {
        const url = `/api/v1/cnsut/cms/data/get-cnsut-visit-statistics`;
        return postData<GetCnsutVisitStatisticsResponse[]>(url, request);
    };

    const postGetCnsutMenuStatistics = async (request: GetCnsutStatisticsMenuRequestDTO): Promise<GetCnsutMenuStatisticsResponse[]> => {
        const url = `/api/v1/cnsut/cms/data/get-cnsut-menu-statistics`;
        return postData<GetCnsutMenuStatisticsResponse[]>(url, request);
    };

    const postUploadImageContent = async (file: File): Promise<any> => {
        const formData = new FormData();
        if (file) {
            formData.append('file', file);
        } else {
            const emptyFile = new Blob([], { type: 'application/octet-stream' });
            formData.append('file', emptyFile, 'empty-file');
        }
        return postData<any>('/api/v1/cnsut/web-editors/upload-image', formData, 'multipart/form-data');
    };

    // const createFormData = (file: File | File[] | null, reqDTO: any, paramName: string = 'files'): FormData => {
    const createFormData = (file: File | File[] | null, reqDTO: any, paramName: string = 'files', image: File[] = [], imageParamName: string = 'image', imageBoolean: boolean = false): FormData => {
        const formData = new FormData();

        // Append the file(s)
        if (Array.isArray(file)) {
            if (file.length > 0) {
                file.forEach((f) => {
                    // File 객체가 아닌 경우엔 모두 날리기..?
                    if (f instanceof File || !( (f as any).fileId || (f as any).imageApi || (f as any).filePath)) {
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
        
        // 메인베너때문에 추가
        if (imageBoolean) {
            if (image && image.length > 0) {
                image.forEach((f) => {
                    if (f instanceof File || !( (f as any).fileId || (f as any).imageApi)) {
                        formData.append(imageParamName, f);
                    }
                });
            } else if (image instanceof File) {
                formData.append(imageParamName, image);
            } else {
                const emptyFile = new Blob([], { type: 'application/octet-stream' });
                formData.append(imageParamName, emptyFile, 'empty-file');
            }
        }
        return formData;
    };

    // 자문관리-설문관리
    const postGetSurveys = async (request: GetSurveysRequestDTO, page = 0, size = 20): Promise<GetSurveysResponse> => {
        const url = `/api/v1/cnsut/cms/surveys/get-surveys?page=${page}&size=${size}`;
        return postData<GetSurveysResponse>(url, request);
    };

    const postGetSurvey = async (request: GetSurveyRequestDTO): Promise<GetSurveyResponse> => {
        const url = `/api/v1/cnsut/cms/surveys/get-survey`;
        return postData<GetSurveyResponse>(url, request);
    };

    const postUpdateSurvey = async (request: UpdateSurveyRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/surveys/update-survey`;
        return postData<any>(url, request);
    };

    const postCreateSurvey = async (request: CreateSurveyRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/surveys/create-survey`;
        return postData<any>(url, request);
    };
    
    const postDeleteSurvey = async (request: DeleteSurveyRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/surveys/delete-survey`;
        return postData<any>(url, request);
    };

    const postGetSurveyItems = async (request: GetSurveyItemsRequestDTO, page = 0, size = 20): Promise<GetSurveyItemsResponse> => {
        const url = `/api/v1/cnsut/cms/surveys/get-survey-items?page=${page}&size=${size}`;
        return postData<GetSurveyItemsResponse>(url, request);
    };

    const postUpdateSurveyItemOrderUp = async (request: SurveyItemRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/surveys/update-order-up`;
        return postData<any>(url, request);
    };

    const postUpdateSurveyItemOrderDown = async (request: SurveyItemRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/surveys/update-order-down`;
        return postData<any>(url, request);
    };

    const postGetSurveyItem = async (request: SurveyItemRequestDTO): Promise<GetSurveyItemResponse> => {
        const url = `/api/v1/cnsut/cms/surveys/get-survey-detail`;
        return postData<GetSurveyItemResponse>(url, request);
    };

    const postUpdateSurveyItem = async (request: UpdateSurveyItemRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/surveys/update-survey-detail`;
        return postData<any>(url, request);
    };

    const postCreateSurveyItem = async (request: CreateSurveyItemRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/surveys/create-survey-item`;
        return postData<any>(url, request);
    };

    const postDeleteSurveyItem = async (request: DeleteSurveyItemRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/surveys/delete-survey-detail`;
        return postData<any>(url, request);
    };

    // 상담/메일관리 - 메일발송
    const postGetMembers = async (request: GetMembersRequestDTO, page = 0, size = 20): Promise<GetMembersResponse> => {
        const url = `/api/v1/cnsut/cms/mail/get-members?page=${page}&size=${size}`;
        return postData<GetMembersResponse>(url, request);
    };

    // 상담/메일관리 - 수신거부 관리
    const postGetUnsubscribeMembers = async (request: GetUnsubscribeMembersRequestDTO, page = 0, size = 20): Promise<GetUnsubscribeMembersResponse> => {
        const url = `/api/v1/cnsut/cms/mail/get-unsubscribe-members?page=${page}&size=${size}`;
        return postData<GetUnsubscribeMembersResponse>(url, request);
    };

    const postDownloadUnsubscribeMembersExcel = async (request: GetUnsubscribeMembersRequestDTO): Promise<BlobResponse> => {
        const url = `/api/v1/cnsut/cms/mail/download-excel`;
        return postBlobData<BlobResponse>(url, request);
    };

    const postGetMailTemplates = async (page = 0, size = 10): Promise<GetMailTemplatesResponse> => {
        const url = `/api/v1/cnsut/cms/mail/get-mail-templates?page=${page}&size=${size}`;
        return postData<GetMailTemplatesResponse>(url, {});
    };

    const getAdminInfo = async (): Promise<GetAdminInfoResponse> => {
        const url = '/api/v1/cnsut/cms/mail/get-admin-info';
        return postData<GetAdminInfoResponse>(url, {});
    };

    const getAdminInfos = async (): Promise<GetAdminInfoResponse> => {
        const url = '/api/v1/cnsut/cms/mail/get-admin-infos';
        return postData<GetAdminInfoResponse>(url, {});
    };

    const postUpdateUnsubscribe = async (request: UpdateUnsubscribeRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/mail/update-unsubscribe`;
        return postData<any>(url, request);
    };

    const postUpdateSubscribe = async (request: UpdateUnsubscribeRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/mail/update-subscribe`;
        return postData<any>(url, request);
    };

    // 상담/메일관리 - 자동발송메일내역
    const postGetAutoSendingMails = async (request: GetAutoSendingMailsRequestDTO, page = 0, size = 20): Promise<GetAutoSendingMailsResponse> => {
        const url = `/api/v1/cnsut/cms/mail/get-auto-sending-mails?page=${page}&size=${size}`;
        return postData<GetAutoSendingMailsResponse>(url, request);
    };

    const postGetAutoSendingMail = async (request: GetAutoSendingMailRequestDTO): Promise<GetAutoSendingMailResponse> => {
        const url = `/api/v1/cnsut/cms/mail/get-auto-sending-mail`;
        return postData<GetAutoSendingMailResponse>(url, request);
    };

    const postDeleteAutoMail = async (request: GetAutoSendingMailRequestDTO): Promise<any> => {
        const url = `/api/v1/cnsut/cms/mail/delete-auto-mail`;
        return postData<any>(url, request);
    };

    // 메일 - 템플릿
    const postGetMailTemplate = async (request: GetMailTemplateRequest): Promise<any> => {
        const url = `/api/v1/cnsut/cms/mail/get-mail-template`;
        return postData<any>(url, request);
    };

    const postCreateMailTemplate = async (request: CreateMailTemplateRequest): Promise<any> => {
        const url = `/api/v1/cnsut/cms/mail/create-mail-templates`;
        return postData<any>(url, request);
    };

    const postUpdateMailTemplate = async (request: UpdateMailTemplateRequest): Promise<any> => {
        const url = `/api/v1/cnsut/cms/mail/update-mail-template`;
        return postData<any>(url, request);
    };

    const postDeleteMailTemplate = async (request: DeleteMailTemplateRequest): Promise<any> => {
        const url = `/api/v1/cnsut/cms/mail/delete-mail-template`;
        return postData<any>(url, request);
    };

    const postSendMails = async (files: File[], request: SendMailsRequest): Promise<any> => {
        const formData = createFormData(files, request, 'files');
        const url = `/api/v1/cnsut/cms/mail/send-mails`;
        return postData<any>(url, formData, 'multipart/form-data');
    };

    const postGetFAQs = async (request: GetFAQsRequest, page = 0, size = 20): Promise<GetFAQsResponse> => {
        const url = `/api/v1/cnsut/cms/boards/get-faqs?page=${page}&size=${size}`;
        return postData<GetFAQsResponse>(url, request);
    };

    const postGetFAQ = async (request: GetFAQRequest): Promise<GetFAQResponse> => {
        const url = `/api/v1/cnsut/cms/boards/get-faq`;
        return postData<GetFAQResponse>(url, request);
    };

    const postCreateFAQs = async (request: CreateFAQsRequest): Promise<any> => {
        const url = `/api/v1/cnsut/cms/boards/create-faq`;
        return postData<any>(url, request);
    };

    const postUpdateFAQs = async (request: UpdateFAQsRequest): Promise<any> => {
        const url = `/api/v1/cnsut/cms/boards/update-faq`;
        return postData<any>(url, request);
    };

    const postDeleteFAQs = async (request: DeleteFAQsRequest): Promise<any> => {
        const url = `/api/v1/cnsut/cms/boards/delete-faq`;
        return postData<any>(url, request);
    };

    // 상담/메일관리 - QnA관리
    const postGetQnAs = async (request: GetQnAsRequest, page = 0, size = 20): Promise<GetQnAsResponse> => {
        const url = `/api/v1/cnsut/cms/boards/get-qnas?page=${page}&size=${size}`;
        return postData<GetQnAsResponse>(url, request);
    };

    const postGetQnA = async (request: GetQnARequest): Promise<GetQnAResponse> => {
        const url = `/api/v1/cnsut/cms/boards/get-qna`;
        return postData<GetQnAResponse>(url, request);
    };

    const postCreateQnA = async (files: File[], request: CreateQnARequest): Promise<any> => {
        const formData = createFormData(files, request, 'files');
        const url = `/api/v1/cnsut/cms/boards/create-qna-answer`;
        return postData<any>(url, formData, 'multipart/form-data');
    };

    const postUpdateQnA = async (files: File[], request: UpdateQnARequest): Promise<any> => {
        const formData = createFormData(files, request, 'files');
        const url = `/api/v1/cnsut/cms/boards/update-qna-answer`;
        return postData<any>(url, formData, 'multipart/form-data');
    };

    const postDeleteQnA = async (request: DeleteQnARequest): Promise<any> => {
        const url = `/api/v1/cnsut/cms/boards/delete-qna-answer`;
        return postData<any>(url, request);
    };

    const postDownloadQnAs = async (request: GetQnAsRequest): Promise<BlobResponse> => {
        const url = `/api/v1/cnsut/cms/boards/download-qna-excel`;
        return postBlobData<BlobResponse>(url, request);
    };

    // 자문관리 > 데이터관리
    const postDownloadComps = async (): Promise<BlobResponse> => {
        const url = `/api/v1/cnsut/cms/data/download-comps`;
        return postBlobData<BlobResponse>(url, {});
    };

    const postDownloadExperts = async (): Promise<BlobResponse> => {
        const url = `/api/v1/cnsut/cms/data/download-experts`;
        return postBlobData<BlobResponse>(url, {});
    };

    const postDownloadCompRslts = async (request: DownloadCompRsltsRequest): Promise<BlobResponse> => {
        const url = `/api/v1/cnsut/cms/data/download-comp-rslts`;
        return postBlobData<BlobResponse>(url, request);
    };

    const postDownloadExpertRslts = async (request: DownloadExpertRsltsRequest): Promise<BlobResponse> => {
        const url = `/api/v1/cnsut/cms/data/download-expert-rslts`;
        return postBlobData<BlobResponse>(url, request);
    };

    const postDownloadSurveyResponse = async (request: DownloadSurveyResponseRequest): Promise<BlobResponse> => {
        const url = `/api/v1/cnsut/cms/data/download-survey-response`;
        return postBlobData<BlobResponse>(url, request);
    };

    const postDownloadCnsuts = async (request: DownloadCnsutsRequest): Promise<BlobResponse> => {
        const url = `/api/v1/cnsut/cms/data/download-cnsuts`;
        return postBlobData<BlobResponse>(url, request);
    };

    const getCnsutsStatistics = async (request: GetCnsutsStatisticsRequest): Promise<GetCnsutsStatisticsResponse[]> => {
        const url = `/api/v1/cnsut/cms/data/get-cnsuts-statistics`;
        return postData<GetCnsutsStatisticsResponse[]>(url, request);
    };

    const getSurveysStatistics = async (request: GetSurveysStatisticsRequest): Promise<GetSurveysStatisticsResponse> => {
        const url = `/api/v1/cnsut/cms/data/get-surveys-statistics`;
        return postData<GetSurveysStatisticsResponse>(url, request);
    };

    const getStatisticsMenus = async (): Promise<GetStatisticsMenusResponse[]> => {
        const url = `/api/v1/cnsut/cms/data/get-menus`;
        return postData<GetStatisticsMenusResponse[]>(url, {});
    };

    // 콘텐츠관리 - 메뉴 관리
    const getMenus = async (): Promise<GetMenusResponse> => {
        const url = `/api/v1/cnsut/cms/menus/auth/get-menus`;
        return postData<GetMenusResponse>(url, {});
    };

    const createMenu = async (request: CreateMenuRequest): Promise<any> => {
        const url = `/api/v1/cnsut/cms/menus/auth/create-menu`;
        return postData<any>(url, request);
    };

    const updateMenu = async (request: UpdateMenuRequest): Promise<any> => {
        const url = `/api/v1/cnsut/cms/menus/auth/update-menu`;
        return postData<any>(url, request);
    };

    const deleteMenu = async (request: DeleteMenuRequest): Promise<any> => {
        const url = `/api/v1/cnsut/cms/menus/auth/delete-menu`;
        return postData<any>(url, request);
    };

    const updateMenuDisplayOrder = async (request: UpdateMenuDisplayOrderRequest[]): Promise<any> => {
        const url = `/api/v1/cnsut/cms/menus/auth/update-menu-display-order`;
        return postData<any>(url, request);
    };

    // 콘텐츠관리 - 메인관리
    const getMainManagers = async (request: GetMainManagersRequest, page = 0, size = 20): Promise<GetMainManagersResponse> => {
        const url = `/api/v1/cnsut/cms/main/get-mains?page=${page}&size=${size}`;
        return postData<GetMainManagersResponse>(url, request);
    };

    const getMainManager = async (request: GetMainManagerRequest): Promise<GetMainManagerResponse> => {
        const url = `/api/v1/cnsut/cms/main/get-main`;
        return postData<GetMainManagerResponse>(url, request);
    };

    const deleteMainManager = async (request: DeleteMainManagerRequest): Promise<any> => {
        const url = `/api/v1/cnsut/cms/main/delete-main`;
        return postData<any>(url, request);
    };

    const getDownloadMainFile = async (fileId: number): Promise<Blob> => {
        const url = `/api/v1/cnsut/cms/main/file/download/${fileId}`;
        return getImageFile<Blob>(url);
    };

    const createMainManager = async (files: File[], image: File[], request: CreateMainManagerRequest): Promise<any> => {
        const formData = createFormData(files, request, 'files', image, 'image', true);
        const url = `/api/v1/cnsut/cms/main/create-main`;
        return postData<any>(url, formData, 'multipart/form-data');
    };

    const updateMainManager = async (files: File[], image: File[], request: UpdateMainManagerRequest): Promise<any> => {
        const formData = createFormData(files, request, 'files', image, 'image', true);
        const url = `/api/v1/cnsut/cms/main/update-main`;
        return postData<any>(url, formData, 'multipart/form-data');
    };

    const getMainManagerThumbImage = async (imageId: number): Promise<Blob> => {
        const url = `/api/v1/cnsut/cms/main/image/${imageId}`;
        return getImageFile<Blob>(url);
    };

    // 콘텐츠관리 - 약관관리
    const getPolicies = async (request: GetPoliciesRequest, page = 0, size = 20): Promise<GetPoliciesResponse> => {
        const url = `/api/v1/cnsut/cms/policys/get-policys?page=${page}&size=${size}`;
        return postData<GetPoliciesResponse>(url, request);
    };

    const getPolicy = async (request: GetPolicyRequest): Promise<GetPolicyResponse> => {
        const url = `/api/v1/cnsut/cms/policys/get-policy`;
        return postData<GetPolicyResponse>(url, request);
    };

    const createPolicy = async (request: CreatePolicyRequest): Promise<any> => {
        const url = `/api/v1/cnsut/cms/policys/create-policy`;
        return postData<any>(url, request);
    };

    const updatePolicy = async (request: UpdatePolicyRequest): Promise<any> => {
        const url = `/api/v1/cnsut/cms/policys/update-policy`;
        return postData<any>(url, request);
    };

    const deletePolicy = async (request: DeletePolicyRequest): Promise<any> => {
        const url = `/api/v1/cnsut/cms/policys/delete-policy`;
        return postData<any>(url, request);
    };

    // 시스템관리 - 공통코드관리
    const getCodes = async (): Promise<GetCodesResponse[]> => {
        const url = `/api/v1/cnsut/cms/codes/get-codes`;
        return postData<GetCodesResponse[]>(url, {});
    };

    const createCode = async (request: CreateCodeRequest): Promise<any> => {
        const url = `/api/v1/cnsut/cms/codes/create-code`;
        return postData<any>(url, request);
    };

    const updateCode = async (request: UpdateCodeRequest): Promise<any> => {
        const url = `/api/v1/cnsut/cms/codes/update-code`;
        return postData<any>(url, request);
    };

    const deleteCode = async (request: DeleteCodeRequest): Promise<any> => {
        const url = `/api/v1/cnsut/cms/codes/delete-code`;
        return postData<any>(url, request);
    };

    const updateCodeDisplayOrder = async (request: UpdateCodeDisplayOrderRequest[]): Promise<any> => {
        const url = `/api/v1/cnsut/cms/codes/update-code-display-order`;
        return postData<any>(url, request);
    };

    // 이미지 미리보기용
    //get-banner image
    const getPreviewImage = async (url: string): Promise<Blob> => {
        return getImageFile<Blob>(url);
    };

    // 파일 다운로드 공통
    const getCnsutFileDownload = async (type:string, fileId: number): Promise<BlobResponse> => {
        const url = `/api/v1/cms/files/download/${type}/${fileId}`;
        return getBlobFile<BlobResponse>(url);
    };

    const getCnsutFilePDFViewer = async (type:string, fileId: number, onProgress: (progress: number) => void, signal?: AbortSignal): Promise<PDFResponse> => {
        const url = `/api/v1/cms/files/download/${type}/${fileId}`;
        return getPdfFile<PDFResponse>(url, undefined, onProgress, signal);
    };

    return {
        getImageFile,
        postGetComps,
        postCompDownloadExcel,
        getCompDownloadBusinessRegistrationCertificate,
        getCompPDFViewerBusinessRegistrationCertificate,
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
        postGetAdminsAll,
        postCreateAdminTransfer,
        postGetUserInfoAuditLogs,
        postGetSchedules,
        postGetSchedule,
        postGetSchedulesDetail,
        postGetCnsutCompList,
        postGetSelectCompCnstList,
        postCreateSchedule,
        postGetCnsutApp,
        postGetCnsutExperts,
        postGetRecognizedExperts,
        postDownloadCnsutUnitExcel,
        postGetCnsutAppDetail,
        postUpdateCnsutStatus,
        postDownloadCnsutExcel,
        postDownloadCnsutCompExcel,
        postGetCnsutCompDetail,
        postGetAdminManagers,
        postGetCnsutMng,
        postGetCnsutSchedules,
        postUpdateCnsutSchedules,
        postDeleteCnsutSchedules,
        postGetEvents,
        postGetEvent,
        postCreateEvent,
        postUpdateEvent,
        postDeleteEvent,
        postCreateCnsutMng,
        postUpdateCnsutMng,
        postGetCnsutResult,
        postDownloadCnsutResultExcel,
        postGetCnsutApplicationForm,
        postDownloadExpertsResultExcel,
        postGetCnsutExpertsRslt,
        getDownloadCnsutExpertsRsltFile,
        getPDFViewerCnsutExpertsRsltFile,
        getDownloadCnsutExpertsCertificationFile,
        getPDFViewerCnsutExpertsCertificationFile,
        getDownloadCnsutExpertsFile,
        getPDFViewerCnsutExpertsFile,
        getDownloadCnsutCompanyFile,
        getPDFViewerCnsutCompanyFile,
        postDownloadCnsutExpertsCertification,
        postPDFViewerCnsutExpertsCertification,
        postUpdateExpertsCnsutStatus,
        postDownloadCompRsltExcel,
        postGetCnsutCompRslt,
        postUpdateCompCnsutStatus,
        postGetCnsutSurvey,
        postGetAdminOpinion,
        postUpdateAdminOpinion,
        postGetCnsutChangeManager,
        postDownloadInterruptionCnsutExcel,
        postGetInterruptionCnsut,
        postGetInterruptionCnsutDetail,
        postDownloadSurvey,
        postGetTechCates,
        postGetTechCateDetail,
        postUpdateTechCate,
        postCreateTechCate,
        postDeleteTechCate,
        postGetMainCates,
        postUpdateMainCateDisplayOrder,
        postGetMainCate,
        postUpdateMainCate,
        postCreateMainCate,
        postDeleteMainCate,
        postGetSubCates,
        postGetSubCate,
        postUpdateSubCate,
        postCreateSubCate,
        postDeleteSubCate,
        getImage,
        postGetCaseManagement,
        postUpdateCaseOrder,
        postGetCase,
        postCreateCase,
        postUpdateCase,
        postDeleteCase,
        postGetNotices,
        postGetNotice,
        postCreateNotice,
        postUpdateNotice,
        postDeleteNotice,
        postGetDataRoom,
        postGetDataRoomDetail,
        postGetRepositoryLink,
        postUpdateRepositoryLink,
        postGetCodeInfos,
        postCreateRepository,
        postDeleteRepository,
        postUpdateRepository,
        postGetPopupWindow,
        postGetPopupWindowDetail,
        postCreatePopupWindow,
        postUpdatePopupWindow,
        postDeletePopupWindow,
        getPopupImage,
        postGetBanners,
        postGetBanner,
        postCreateBanner,
        postUpdateBanner,
        postDeleteBanner,
        postCreateContent,
        postGetContents,
        postGetContent,
        postGetCnsutUserStatistics,
        postGetCnsutVisitStatistics,
        postGetCnsutMenuStatistics,
        postUploadImageContent,
        postGetSurveys,
        postGetSurvey,
        postUpdateSurvey,
        postDeleteSurvey,
        postCreateSurvey,
        postGetSurveyItems,
        postUpdateSurveyItemOrderUp,
        postUpdateSurveyItemOrderDown,
        postGetSurveyItem,
        postUpdateSurveyItem,
        postDeleteSurveyItem,
        postCreateSurveyItem,
        postGetMembers,
        postGetUnsubscribeMembers,
        postDownloadUnsubscribeMembersExcel,
        postUpdateUnsubscribe,
        postUpdateSubscribe,
        postGetAutoSendingMails,
        postGetAutoSendingMail,
        postDeleteAutoMail,
        postGetMailTemplate,
        postCreateMailTemplate,
        postUpdateMailTemplate,
        postDeleteMailTemplate,
        postSendMails,
        postGetSchedulesStatistics,
        postSchedulesDownloadPDF,
        postSchedulesDownloadExcel,
        postGetCnsutsAppStatistics,
        postGetRegionStatistics,
        postGetFAQs,
        postGetFAQ,
        postCreateFAQs,
        postUpdateFAQs,
        postDeleteFAQs,
        postGetQnAs,
        postGetQnA,
        postCreateQnA,
        postUpdateQnA,
        postDeleteQnA,
        postDownloadQnAs,
        postGetMailTemplates,
        getAdminInfo,
        getAdminInfos,
        postDownloadComps,
        postDownloadExperts,
        postDownloadCompRslts,
        postDownloadExpertRslts,
        postDownloadSurveyResponse,
        postDownloadCnsuts,
        getCnsutsStatistics,
        getSurveysStatistics,
        getStatisticsMenus,
        getMenus,
        createMenu,
        updateMenu,
        deleteMenu,
        updateMenuDisplayOrder,
        getMainManagers,
        getMainManager,
        deleteMainManager,
        getDownloadMainFile,
        createMainManager,
        updateMainManager,
        getMainManagerThumbImage,
        getPolicies,
        getPolicy,
        createPolicy,
        updatePolicy,
        deletePolicy,
        getCodes,
        createCode,
        updateCode,
        deleteCode,
        updateCodeDisplayOrder,
        getPreviewImage,
        postUpdateSchedule,
        getCnsutFileDownload,
        getCnsutFilePDFViewer,
        postGetCompUsers,
        postUpdateExpertManagerStatus,
        postRestoreInterruptionCnsut,
        postUpdateCnsutApp,
        postUpdateCompCnsutRslt,
        postUpdateExpertsCnsutRslt,
        getDownloadCommonFile,
        getPDFViewerCommonFile
    };
};
