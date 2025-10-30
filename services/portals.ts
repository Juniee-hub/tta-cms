import {
    AuditLogRequest,
    BannerRequest,
    postBannerRequest,
    BannerRequestDTO,
    BannerRequestUpdateDTO,
    ChangeMasterRequest,
    ContentVersionsRequest,
    CreateAnswersRequest,
    CreateAuthRequest,
    CreateBoardRequest,
    CreateFaqRequest,
    CreateIpInfoRequest,
    CreatePrivacyRequest,
    CreateVideoRequest,
    DeleteAuthRequest,
    DeleteBannerRequest,
    DeleteBoardRequest,
    GetAnswersRequest,
    GetAuthRequest,
    GetBoardRequest,
    GetBoardsRequest,
    GetContentCurrentRequest,
    GetContentRequest,
    GetIpRequest,
    GetIpsRequest,
    GetManagerAuthsRequest,
    GetMenuRequest,
    GetUserInfoDetailRequest,
    GetUserInfosRequest,
    ManagerAuthsRequest,
    // NoticeSiteShowRequest,
    // NoticeSiteShowUpdateRequest,
    PopupRequestDTO,
    PopupSearchRequest,
    PrivacyRequest,
    PrivacysRequest,
    PublicationDetailRequest,
    PublicationsRequest,
    StdScheduleRequest,
    StdScheduleSiteRequest,
    StdSchedulesRequest,
    UpdateAnswerRequest,
    UpdateFaqRequest,
    UpdateBoardRequest,
    UpdateContentRequest,
    UpdateIpInfoRequest,
    UpdateMenuRequest,
    UpdatePrivacyRequest,
    UpdateStdScheduleRequest,
    CreateStdScheduleRequest,
    UpdateStdScheduleDetailRequest,
    DeleteStdScheduleRequest,
    UpdateStdScheduleSiteRequest,
    UpdateUserInfoRequest,
    UpdateVideoRequest,
    UserDeleteRequest,
    UserInfoAuditLogRequest,
    VideoRequest,
    VideosRequest,
    PopupGetRequest,
    GetLoginLogsRequest,
    GetSystemErrorLogRequest,
    GetSystemErrorLogsRequest,
    GetManagersAuthsRequest,
    DeletePopupRequest,
    DeletePrivacyRequest,
    DeleteIpInfoRequest,
    GetCodesRequest,
    GetCodeRequest,
    CreateCodeRequest,
    UpdateCodeRequest,
    DeleteCodeRequest,
    UpdateCodeDisplayOrderRequest,
    GetStaffInfosRequest,
    GetBoardSiteShowsRequest,
    BoardSiteShowRequest,
    BoardSiteShowUpdateRequest,
    DeleteContentVersionRequest,
    UpdateBoardShowFlagRequest,
    PublicationCategoryRequest,
    UserCreateRequest,
    GetUserNotTTAStaffRequest,
    UpdateContent2Request,
} from '@/types/parameters';
import {
    Answer,
    AuthInfoResponse,
    BannerResponse,
    postBannerResponse,
    ContentCode,
    ContentDetail,
    ContentVersion,
    DeleteBoardResponse,
    GetAuthResponse,
    GetBoardResponse,
    GetBoardsResponse,
    GetContentCurrentResponse,
    GetIpResponse,
    GetIpsResponse,
    GetMenuAuthResponse,
    GetMenuDetailsResponse,
    GetMenusResponse,
    GetUserInfosResponse,
    ManagerAuth,
    MaskedUserInfo,
    MasterInfo,
    // NoticeSiteShow,
    // NoticeSiteShowResponse,
    PopupInfoResponse,
    PrivacyResponse,
    PrivacysResponse,
    Publication,
    PublicationRequestDTO,
    PublicationsResponse,
    PublicationUpdateRequestDTO,
    PublicationDeleteRequestDTO,
    StdScheduleResponse,
    StdScheduleSite,
    StdScheduleSiteResponse,
    StdSchedulesResponse,
    UpdateAuthRequest,
    UserInfoAuditLogResponse,
    UserInfoDetail,
    VideoResponse,
    VideosResponse,
    PopupGetInfo,
    VideoTypesResponse,
    GetVisitorStatsResponse,
    GetOsStatsResponse,
    GetBrowserStatsResponse,
    GetSystemStatusResponse,
    GetLoginLogsResponse,
    GetSystemErrorLogsResponse,
    GetSystemErrorLogResponse,
    GetPublicationStatsRequest,
    GetPublicationStatsResponse,
    ManagerAuthResponse,
    Codes,
    Code,
    CMSMenuAuthItem,
    UpdateMenuAuthRequest,
    CreateMenuAuthRequest,
    UpdateMenuDisplayOrderAuthRequest,
    GetMenuContentRequest,
    DeleteMenuAuthRequest,
    GetStaffInfosResponse,
    UserMenuAuthItem,
    BoardSiteShowResponse,
    BoardSiteShow,
    GetAllAuthMenusResponse,
    PublicationCategory,
    UserNotTTAStaffInfo,
    GetUserNotTTAStaffInfosResponse,
    GetContentsRequest,
    GetContentsResponse,
} from '@/types/portals/types';
import { useApi } from './apiService';
import { GetContentResponse } from '@/types/advisorySystem/types';

interface CSVResponse {
    blob: Blob;
    fileName: string;
}

export const useApiPortals = () => {
    const { postData, getImageFile, postCSVData, getCSVData } = useApi();

    //get-banners
    const postBanners = async (request: BannerRequest): Promise<BannerResponse> => {
        return postData<BannerResponse>('/api/v1/portal/cms/banners/get-banners', request);
    };

    //get-banner
    const postBanner = async (request: postBannerRequest): Promise<postBannerResponse> => {
        return postData<postBannerResponse>('/api/v1/portal/cms/banners/get-banner', request);
    };

    //get-banner image
    const getBannerImage = async (url: string): Promise<Blob> => {
        return getImageFile<Blob>(url);
    };

    //create-banners
    // const postCreateBanner = async (file: File, reqDTO: BannerRequestDTO, userDetails?: UserDetails): Promise<any> => {
    const postCreateBanner = async (file: File, reqDTO: BannerRequestDTO): Promise<any> => {
        const formData = createFormData(file, reqDTO, 'file');
        return postData<any>('/api/v1/portal/cms/banners/create-banner', formData, 'multipart/form-data');
    };

    //update
    const postUpdateBanner = async (file: File, reqDTO: BannerRequestUpdateDTO): Promise<any> => {
        const formData = createFormData(file, reqDTO, 'file');
        return postData<any>('/api/v1/portal/cms/banners/update-banner', formData, 'multipart/form-data');
    };

    const postDeleteBanner = async (params: DeleteBannerRequest): Promise<void> => {
        return postData<void>('/api/v1/portal/cms/banners/delete-banner', params);
    };

    //get-popups
    const postGetPopups = async (data: PopupSearchRequest, page = 0, size = 20): Promise<PopupInfoResponse> => {
        const url = `/api/v1/portal/cms/popups/get-popups?page=${page}&size=${size}`;
        return postData<PopupInfoResponse>(url, data);
    };

    const postGetPopup = async (data: PopupGetRequest): Promise<PopupGetInfo> => {
        return postData<PopupGetInfo>('/api/v1/portal/cms/popups/get-popup', data);
    };

    //create-popup
    const postCreatePopup = async (file: File, reqDTO: PopupRequestDTO): Promise<any> => {
        // Create FormData
        const formData = new FormData();

        // Append the file
        if (file) {
            formData.append('file', file);
        } else {
            // 파일이 없으면 빈 파일을 FormData에 추가
            const emptyFile = new Blob([], { type: 'application/octet-stream' }); // 빈 Blob 객체 생성
            formData.append('file', emptyFile, 'empty-file'); // 'empty-file'은 파일 이름으로 사용 가능
        }

        // Append the request DTO as a string
        formData.append('reqDTO', new Blob([JSON.stringify(reqDTO)], { type: 'application/json' }));

        // Append the request userDetails as a string
        // formData.append('userDetails', JSON.stringify(userDetails));

        // Send the POST request
        return postData<any>('/api/v1/portal/cms/popups/create-popup', formData, 'multipart/form-data');
    };

    //update-popup
    const postUpdatePopup = async (file: File, reqDTO: PopupRequestDTO): Promise<any> => {
        // update FormData
        const formData = new FormData();

        // Append the file
        if (file) {
            formData.append('file', file);
        } else {
            // 파일이 없으면 빈 파일을 FormData에 추가
            const emptyFile = new Blob([], { type: 'application/octet-stream' }); // 빈 Blob 객체 생성
            formData.append('file', emptyFile, 'empty-file'); // 'empty-file'은 파일 이름으로 사용 가능
        }

        // Append the request DTO as a string
        formData.append('reqDTO', new Blob([JSON.stringify(reqDTO)], { type: 'application/json' }));

        // Append the request userDetails as a string
        // formData.append('userDetails', JSON.stringify(userDetails));

        // Send the POST request
        return postData<any>('/api/v1/portal/cms/popups/update-popup', formData, 'multipart/form-data');
    };

    const postDeletePopup = async (data: DeletePopupRequest): Promise<any> => {
        return postData<any>('/api/v1/portal/cms/popups/delete-popup', data);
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
    const postGetStdSchedules = async (data: StdSchedulesRequest, page = 0, size = 20): Promise<StdSchedulesResponse> => {
        return postData<StdSchedulesResponse>(`/api/v1/portal/cms/schedules/get-std-schedules?page=${page}&size=${size}`, data);
    };

    //GetStdSchedule
    const postGetStdSchedule = async (data: StdScheduleRequest): Promise<StdScheduleResponse> => {
        return postData<StdScheduleResponse>('/api/v1/portal/cms/schedules/get-std-schedule', data);
    };

    //postUpdateStdSchedule
    const postUpdateStdSchedule = async (data: UpdateStdScheduleRequest): Promise<any> => {
        return postData<any>('/api/v1/portal/cms/schedules/update-std-schedule', data);
    };

    const postCreateStdSchedule = async (data: CreateStdScheduleRequest): Promise<any> => {
        const url = `/api/v1/portal/cms/schedules/create-std-schedule`;
        return postData<any>(url, data);
    };

    const postUpdateStdScheduleDetail = async (data: UpdateStdScheduleDetailRequest): Promise<any> => {
        const url = `/api/v1/portal/cms/schedules/update-std-schedule-detail`;
        return postData<any>(url, data);
    };

    const postDeleteStdScheduleDetail = async (data: DeleteStdScheduleRequest): Promise<any> => {
        const url = `/api/v1/portal/cms/schedules/delete-std-schedule`;
        return postData<any>(url, data);
    };

    // postGetContentCurrent
    const postGetContentCurrent = async (data: GetContentCurrentRequest): Promise<GetContentCurrentResponse> => {
        return postData<GetContentCurrentResponse>('/api/v1/portal/cms/contents/get-content-current', data);
    };

    // postUpdateContent
    const postUpdateContent = async (data: UpdateContentRequest): Promise<any> => {
        return postData<any>('/api/v1/portal/cms/contents/update-content', data);
    };

    // postDeleteContent
    const postDeleteContent = async (data: DeleteContentVersionRequest): Promise<any> => {
        return postData<any>('/api/v1/portal/cms/contents/delete-content', data);
    };

    //postContentVersions
    const postContentVersions = async (data: ContentVersionsRequest): Promise<ContentVersion[]> => {
        return postData<ContentVersion[]>('/api/v1/portal/cms/contents/get-content-versions', data);
    };

    //postContentDetail
    const postContentDetail = async (data: GetContentRequest): Promise<ContentDetail> => {
        return postData<ContentDetail>('/api/v1/portal/cms/contents/get-content', data);
    };

    /*
    게시판 목록 조회 : /api/v1/portal/cms/contents/board/get-contents                       
    게시판 상세 조회 : /api/v1/portal/cms/contents/board/get-content                        
    게시판 신규 등록 : /api/v1/portal/cms/contents/board/create-content                     
    게시판 수정 :      /api/v1/portal/cms/contents/board/update-content                    
    게시판 삭제 :      /api/v1/portal/cms/contents/board/delete-content     
    */
    const postGetContents = async (data: GetContentsRequest): Promise<GetContentsResponse> => {
        const url = `/api/v1/portal/cms/contents/board/get-contents?page=${data.page}&size=${data.size}`;
        return postData<GetContentsResponse>(url, { contentType: data.contentType });
    };

    const getContent = async (data: { contentId: number }): Promise<GetContentResponse> => {
        const url = `/api/v1/portal/cms/contents/board/get-content`;
        return postData<GetContentResponse>(url, data);
    };

    const deleteContent = async (data: { contentId: number }): Promise<any> => {
        const url = `/api/v1/portal/cms/contents/board/delete-content`;
        return postData<any>(url, data);
    };

    //    /api/v1/portal/cms/contents/board/update-content

    const updateContent = async (data: UpdateContent2Request): Promise<any> => {
        const url = `/api/v1/portal/cms/contents/board/update-content`;
        return postData<any>(url, {
            contentType: data.contentType,
            content: data.content,
            contentId: data.contentId,
            contentName: data.contentTypeName,
        });
    };

    //postGetContentCodes
    const postGetContentCodes = async (): Promise<ContentCode[]> => {
        return postData<ContentCode[]>('/api/v1/portal/cms/contents/get-content-codes', {});
    };

    // postGetPrivacys
    const postGetPrivacys = async (data: PrivacysRequest, page = 0, size = 20): Promise<PrivacysResponse> => {
        return postData<PrivacysResponse>(`/api/v1/portal/cms/privacys/get-privacys?page=${page}&size=${size}`, data);
    };

    //postGetPrivacy
    const postGetPrivacy = async (data: PrivacyRequest): Promise<PrivacyResponse> => {
        return postData<PrivacyResponse>('/api/v1/portal/cms/privacys/get-privacy', data);
    };

    //postCreatePrivacy
    const postCreatePrivacy = async (data: CreatePrivacyRequest): Promise<any> => {
        return postData<any>('/api/v1/portal/cms/privacys/create-privacy', data);
    };

    //postUpdatePrivacy
    const postUpdatePrivacy = async (data: UpdatePrivacyRequest): Promise<any> => {
        return postData<any>('/api/v1/portal/cms/privacys/update-privacy', data);
    };

    //postDeletePrivacy
    const postDeletePrivacy = async (data: DeletePrivacyRequest): Promise<any> => {
        return postData<any>('/api/v1/portal/cms/privacys/delete-privacy', data);
    };

    // postGetPublications
    const postGetPublications = async (data: PublicationsRequest, page = 0, size = 20): Promise<PublicationsResponse> => {
        const url = `/api/v1/portal/cms/publications/get-publications?page=${page}&size=${size}`;
        return postData<PublicationsResponse>(url, data);
    };

    //postPublicationDetail
    const postPublicationDetail = async (data: PublicationDetailRequest): Promise<Publication> => {
        return postData<Publication>('/api/v1/portal/cms/publications/get-publication', data);
    };

    //postGetPublicationCategory
    const postGetPublicationCategory = async (data: PublicationCategoryRequest): Promise<PublicationCategory[]> => {
        return postData<PublicationCategory[]>('/api/v1/portal/cms/publications/get-publication-category', data);
    };

    const createFormData = (file: File | File[] | null, reqDTO: any, paramName: string = 'files'): FormData => {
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

    const postCreatePublication = async (file: File | File[], reqDTO: PublicationRequestDTO): Promise<any> => {
        const formData = createFormData(file, reqDTO);
        return postData<any>('/api/v1/portal/cms/publications/create-publication', formData, 'multipart/form-data');
    };

    const postUpdatePublication = async (file: File | File[], reqDTO: PublicationUpdateRequestDTO): Promise<any> => {
        const formData = createFormData(file, reqDTO);
        return postData<any>('/api/v1/portal/cms/publications/update-publication', formData, 'multipart/form-data');
    };

    const postDeletePublication = async (data: PublicationDeleteRequestDTO): Promise<any> => {
        return postData<any>('/api/v1/portal/cms/publications/delete-publication', data);
    };

    // postGetVideos
    const postGetVideos = async (data: VideosRequest, page = 0, size = 20): Promise<VideosResponse> => {
        const url = `/api/v1/portal/cms/videos/get-videos?page=${page}&size=${size}`;
        return postData<VideosResponse>(url, data);
    };

    //postGetVideo
    const postGetVideoTypes = async (): Promise<VideoTypesResponse[]> => {
        return postData<VideoTypesResponse[]>('/api/v1/portal/cms/videos/get-video-types', {});
    };

    const postGetVideo = async (data: VideoRequest): Promise<VideoResponse> => {
        return postData<VideoResponse>('/api/v1/portal/cms/videos/get-video', data);
    };

    //postDeleteVideo
    const postDeleteVideo = async (data: VideoRequest): Promise<any> => {
        return postData<VideoResponse>('/api/v1/portal/cms/videos/delete-video', data);
    };

    //postCreateVideo
    const postCreateVideo = async (data: CreateVideoRequest): Promise<any> => {
        return postData<any>('/api/v1/portal/cms/videos/create-video', data);
    };

    // postUpdateVideo
    const postUpdateVideo = async (data: UpdateVideoRequest): Promise<any> => {
        return postData<any>('/api/v1/portal/cms/videos/update-video', data);
    };

    /* Deprecated API */
    // //postGetNoticeSiteShows
    // const postGetNoticeSiteShows = async (): Promise<NoticeSiteShow[]> => {
    //     return postData<NoticeSiteShow[]>('/api/v1/portal/cms/boards/get-notice-site-shows', {});
    // };

    // // postGetNoticeSiteShow
    // const postGetNoticeSiteShow = async (data: NoticeSiteShowRequest): Promise<NoticeSiteShowResponse> => {
    //     return postData<NoticeSiteShowResponse>('/api/v1/portal/cms/boards/get-notice-site-show', data);
    // };

    // // postUpdateNoticeSiteShow
    // const postUpdateNoticeSiteShow = async (data: NoticeSiteShowUpdateRequest): Promise<any> => {
    //     return postData<NoticeSiteShowResponse>('/api/v1/portal/cms/boards/update-notice-site-show', data);
    // };

    //postGetNoticeSiteShows
    const postGetBoardSiteShows = async (data: GetBoardSiteShowsRequest): Promise<BoardSiteShow[]> => {
        return postData<BoardSiteShow[]>('/api/v1/portal/cms/boards/get-board-site-shows', data);
    };

    // postGetNoticeSiteShow
    const postGetBoardSiteShow = async (data: BoardSiteShowRequest): Promise<BoardSiteShowResponse> => {
        return postData<BoardSiteShowResponse>('/api/v1/portal/cms/boards/get-board-site-show', data);
    };

    // postUpdateNoticeSiteShow
    const postUpdateBoardSiteShow = async (data: BoardSiteShowUpdateRequest): Promise<any> => {
        return postData<BoardSiteShowResponse>('/api/v1/portal/cms/boards/update-board-site-show', data);
    };

    //postGetBoard
    const postGetBoards = async (data: GetBoardsRequest, page = 0, size = 20): Promise<GetBoardsResponse> => {
        const url = `/api/v1/portal/cms/boards/get-boards?page=${page}&size=${size}`;
        return postData<GetBoardsResponse>(url, data);
    };

    //postGetBoard
    const postGetBoard = async (data: GetBoardRequest): Promise<GetBoardResponse> => {
        return postData<GetBoardResponse>('/api/v1/portal/cms/boards/get-board', data);
    };

    //postCreateBoard
    const postCreateBoard = async (file: File | File[] | null, reqDTO: CreateBoardRequest): Promise<any> => {
        const formData = createFormData(file, reqDTO, 'file');

        return postData<any>('/api/v1/portal/cms/boards/create-board', formData, 'multipart/form-data');
    };

    const postUpdateBoard = async (file: File | File[], reqDTO: UpdateBoardRequest): Promise<any> => {
        const formData = createFormData(file, reqDTO, 'file');

        return postData<any>('/api/v1/portal/cms/boards/update-board', formData, 'multipart/form-data');
    };

    // postDeleteBoard
    const postDeleteBoard = async (data: DeleteBoardRequest): Promise<DeleteBoardResponse> => {
        return postData<DeleteBoardResponse>('/api/v1/portal/cms/boards/delete-board', data);
    };

    //postCreateFaq
    const postCreateFaq = async (params: CreateFaqRequest): Promise<void> => {
        return postData<void>('/api/v1/portal/cms/boards/create-faq', params);
    };

    //postUpdateAnswer
    const postUpdateAnswer = async (params: UpdateAnswerRequest): Promise<void> => {
        return postData<void>('/api/v1/portal/cms/boards/update-answer', params);
    };

    //postUpdateAnswer
    const postUpdateFaq = async (params: UpdateFaqRequest): Promise<void> => {
        return postData<void>('/api/v1/portal/cms/boards/update-faq', params);
    };

    //postUpdateAnswer
    const postGetFaqClass = async (): Promise<void> => {
        return postData<void>('/api/v1/portal/cms/boards/get-faq-class', {});
    };

    // postGetAnswers
    const postGetAnswers = async (data: GetAnswersRequest): Promise<Answer[]> => {
        return postData<Answer[]>('/api/v1/portal/cms/boards/get-answers', data);
    };

    // postCreateAnswers
    const postCreateAnswers = async (data: CreateAnswersRequest): Promise<any> => {
        return postData<any>('/api/v1/portal/cms/boards/create-answer', data);
    };

    // postCreateQnaAnswers
    const postCreateQnaAnswers = async (file: File | File[] | null, data: CreateAnswersRequest): Promise<any> => {
        const formData = createFormData(file, data, 'files');
        return postData<any>('/api/v1/portal/cms/boards/create-qna-answer', formData, 'multipart/form-data');
    };

    const postUpdateBoardShowFlag = async (data: UpdateBoardShowFlagRequest): Promise<any> => {
        return postData<any>('/api/v1/portal/cms/boards/update-board-show-flag', data);
    };

    //postUserInfos
    const postUserInfos = async (data: GetUserInfosRequest, page = 0, size = 20): Promise<GetUserInfosResponse> => {
        const url = `/api/v1/portal/cms/users/get-user-infos?page=${page}&size=${size}`;
        return postData<GetUserInfosResponse>(url, data);
    };

    //postUserNotTTAStaffInfos
    const postUserNotTTAStaffInfos = async (data: GetUserNotTTAStaffRequest, page = 0, size = 20): Promise<GetUserNotTTAStaffInfosResponse> => {
        const url = `/api/v1/portal/cms/users/get-tta-staffs?page=${page}&size=${size}`;
        return postData<GetUserNotTTAStaffInfosResponse>(url, data);
    };

    //postUserInfoDetail
    const postUserInfoDetail = async (data: GetUserInfoDetailRequest): Promise<UserInfoDetail> => {
        return postData<UserInfoDetail>('/api/v1/portal/cms/users/get-user-info', data);
    };

    //postMaskedUserInfo
    const postMaskedUserInfo = async (data: GetUserInfoDetailRequest): Promise<MaskedUserInfo> => {
        return postData<MaskedUserInfo>('/api/v1/portal/cms/users/get-masked-user-info', data);
    };

    const postUserDelete = async (data: UserDeleteRequest): Promise<any> => {
        return postData<any>('/api/v1/portal/cms/users/delete-user', data);
    };

    const postUserCreate = async (data: UserCreateRequest[]): Promise<any> => {
        const url = `/api/v1/portal/cms/users/create-tta-staffs`;
        return postData<any>(url, data);
    };

    const postUpdateUserInfo = async (data: UpdateUserInfoRequest): Promise<void> => {
        return postData<void>('/api/v1/portal/cms/users/update-user-info', data);
    };

    const postGetStaffInfos = async (data: GetStaffInfosRequest, page = 0, size = 20): Promise<GetStaffInfosResponse> => {
        const url = `/api/v1/portal/cms/users/get-staff-infos?page=${page}&size=${size}`;
        return postData<GetStaffInfosResponse>(url, data);
    };

    //postUserInfoAuditLog
    const postUserInfoAuditLog = async (data: AuditLogRequest): Promise<void> => {
        return postData<void>('/api/v1/portal/cms/logs/create-user-info-audit-log', data);
    };

    // postDeleteBoard
    const postGetIps = async (data: GetIpsRequest, page = 0, size = 20): Promise<GetIpsResponse> => {
        return postData<GetIpsResponse>(`/api/v1/portal/cms/ips/get-ips?page=${page}&size=${size}`, data);
    };

    const postGetIp = async (data: GetIpRequest): Promise<GetIpResponse> => {
        return postData<GetIpResponse>('/api/v1/portal/cms/ips/get-ip', data);
    };

    const postCreateIpInfo = async (data: CreateIpInfoRequest): Promise<any> => {
        return postData<any>('/api/v1/portal/cms/ips/create-ip-info', data);
    };

    const postUpdateIpInfo = async (data: UpdateIpInfoRequest): Promise<any> => {
        return postData<any>('/api/v1/portal/cms/ips/update-ip-info', data);
    };

    const postDeleteIpInfo = async (data: DeleteIpInfoRequest): Promise<any> => {
        return postData<any>('/api/v1/portal/cms/ips/delete-ip-info', data);
    };

    const postUserInfoAuditLogs = async (params: UserInfoAuditLogRequest, page = 0, size = 20): Promise<UserInfoAuditLogResponse> => {
        const url = `/api/v1/portal/cms/logs/get-user-info-audit-logs?page=${page}&size=${size}`;
        return postData<UserInfoAuditLogResponse>(url, params);
    };

    const postMasterInfos = async (): Promise<MasterInfo[]> => {
        return postData<MasterInfo[]>('/api/v1/portal/cms/auths/get-master-infos', {});
    };

    const postChangeMaster = async (params: ChangeMasterRequest): Promise<void> => {
        return postData<void>('/api/v1/portal/cms/auths/change-master', params);
    };

    const postGetAuths = async (params, page = 0, size = 20): Promise<AuthInfoResponse> => {
        const url = `/api/v1/portal/cms/auths/get-auths?page=${page}&size=${size}`;
        return postData<AuthInfoResponse>(url, params);
    };

    const postCreateAuth = async (params: CreateAuthRequest): Promise<void> => {
        return postData<void>('/api/v1/portal/cms/auths/create-auth', params);
    };

    const postDeleteAuth = async (params: DeleteAuthRequest): Promise<void> => {
        return postData<void>('/api/v1/portal/cms/auths/delete-auth', params);
    };

    const postGetAuth = async (params: GetAuthRequest): Promise<GetAuthResponse> => {
        return postData<GetAuthResponse>('/api/v1/portal/cms/auths/get-auth', params);
    };

    const postGetAllAuthMenus = async (): Promise<GetAllAuthMenusResponse> => {
        return postData<GetAllAuthMenusResponse>('/api/v1/portal/cms/auths/get-all-auth-menus', {});
    };

    const postUpdateAuth = async (params: UpdateAuthRequest): Promise<void> => {
        return postData<void>('/api/v1/portal/cms/auths/update-auth', params);
    };

    const postGetMenus = async (params: {}): Promise<GetMenusResponse> => {
        return postData<GetMenusResponse>('/api/v1/portal/cms/menus/get-menus', params);
    };

    const postGetMenuDetails = async (params: GetMenuRequest): Promise<GetMenuDetailsResponse> => {
        return postData<GetMenuDetailsResponse>('/api/v1/portal/cms/menus/get-menu', params);
    };

    const postUpdateMenu = async (params: UpdateMenuRequest): Promise<any> => {
        return postData<any>('/api/v1/portal/cms/menus/update-menu', params);
    };

    const postGetManagerAuths = async (params: GetManagerAuthsRequest): Promise<ManagerAuth[]> => {
        return postData<ManagerAuth[]>('/api/v1/portal/cms/managers/get-manager-auths', params);
    };

    const postGetManagersAuths = async (params: GetManagersAuthsRequest, page = 0, size = 20): Promise<ManagerAuthResponse> => {
        const url = `/api/v1/portal/cms/managers/get-managers-auths?page=${page}&size=${size}`;
        return postData<ManagerAuthResponse>(url, params);
    };

    const postCreateManagerAuths = async (params: ManagerAuthsRequest): Promise<void> => {
        return postData<void>('/api/v1/portal/cms/managers/create-manager-auths', params);
    };

    const postDeleteManagerAuths = async (params: ManagerAuthsRequest): Promise<void> => {
        return postData<void>('/api/v1/portal/cms/managers/delete-manager-auths', params);
    };

    const postGetMenuAuths = async (params: {}): Promise<GetMenuAuthResponse> => {
        return postData<GetMenuAuthResponse>('/api/v1/portal/cms/menus/auth/get-menus', params);
    };

    // 메뉴 관리
    const postGetCmsMenus = async (params: {}): Promise<GetMenusResponse> => {
        return postData<GetMenusResponse>('/api/v1/cms/menus/get-cms-menus', params);
    };

    const postGetUserMenusAuth = async (params: {}): Promise<UserMenuAuthItem[]> => {
        return postData<UserMenuAuthItem[]>('/api/v1/cms/menus/auth/get-user-menus', params);
    };

    const postGetCmsMenusAuth = async (params: {}): Promise<CMSMenuAuthItem[]> => {
        return postData<CMSMenuAuthItem[]>('/api/v1/cms/menus/auth/get-cms-menus', params);
    };

    // /api/v1/cms/menus/auth/get-family-sites
    const postGetFamilySites = async (params: {}): Promise<CMSMenuAuthItem[]> => {
        return postData<CMSMenuAuthItem[]>('/api/v1/cms/menus/auth/get-family-sites', params);
    };

    const postCreateMenuAuth = async (params: CreateMenuAuthRequest): Promise<any> => {
        return postData<any>('/api/v1/cms/menus/auth/create-menu', params);
    };

    const postUpdateMenuAuth = async (params: UpdateMenuAuthRequest): Promise<any> => {
        return postData<any>('/api/v1/cms/menus/auth/update-menu', params);
    };

    const postUpdateMenuDisplayOrderAuth = async (params: UpdateMenuDisplayOrderAuthRequest): Promise<any> => {
        return postData<any>('/api/v1/cms/menus/auth/update-menu-display-order', params);
    };

    const postGetMenuContent = async (params: GetMenuContentRequest): Promise<any> => {
        return postData<any>('/api/v1/cms/menus/auth/get-menu-content', params);
    };

    const postDeleteMenuAuth = async (params: DeleteMenuAuthRequest): Promise<any> => {
        return postData<any>('/api/v1/cms/menus/auth/delete-menu', params);
    };

    // 대시보드
    // 접속자 통계
    const postGetVisitorStatsDaily = async (params: {}): Promise<GetVisitorStatsResponse> => {
        const url = `api/v1/portal/cms/dashboards/get-visitor-stats/daily`;
        return postData<GetVisitorStatsResponse>(url, params);
    };

    const postGetVisitorStatsWeekly = async (params: {}): Promise<GetVisitorStatsResponse> => {
        const url = `api/v1/portal/cms/dashboards/get-visitor-stats/weekly`;
        return postData<GetVisitorStatsResponse>(url, params);
    };

    const postGetVisitorStatsMonthly = async (params: {}): Promise<GetVisitorStatsResponse> => {
        const url = `api/v1/portal/cms/dashboards/get-visitor-stats/monthly`;
        return postData<GetVisitorStatsResponse>(url, params);
    };

    // 접속자 통계 csv 다운로드
    const postGetVisitorStatsDailyCsv = async (): Promise<CSVResponse> => {
        const url = `api/v1/portal/cms/dashboards/get-visitor-stats/daily/csv`;
        return getCSVData<CSVResponse>(url);
    };

    const postGetVisitorStatsWeeklyCsv = async (): Promise<CSVResponse> => {
        const url = `api/v1/portal/cms/dashboards/get-visitor-stats/weekly/csv`;
        return getCSVData<CSVResponse>(url);
    };

    const postGetVisitorStatsMonthlyCsv = async (): Promise<CSVResponse> => {
        const url = `api/v1/portal/cms/dashboards/get-visitor-stats/monthly/csv`;
        return getCSVData<CSVResponse>(url);
    };

    // 정보성 데이터 카드 뷰

    const postGetOsStats = async (params: {}): Promise<GetOsStatsResponse[]> => {
        const url = `api/v1/portal/cms/dashboards/get-os-stats`;
        return postData<GetOsStatsResponse[]>(url, params);
    };

    const postGetBrowserStats = async (params: {}): Promise<GetBrowserStatsResponse[]> => {
        const url = `api/v1/portal/cms/dashboards/get-browser-stats`;
        return postData<GetBrowserStatsResponse[]>(url, params);
    };

    const postGetSystemStatus = async (params: {}): Promise<GetSystemStatusResponse> => {
        const url = `api/v1/portal/cms/dashboards/get-system-status`;
        return postData<GetSystemStatusResponse>(url, params);
    };

    // 로그인 이력
    const postGetLoginLogs = async (data: GetLoginLogsRequest | {}, page: number = 0, size: number = 10): Promise<GetLoginLogsResponse> => {
        const url = `api/v1/portal/cms/dashboards/get-login-logs?page=${page}&size=${size}`;
        return postData<GetLoginLogsResponse>(url, data);
    };

    // 시스템 에러
    const postGetErrorLogs = async (data: GetSystemErrorLogsRequest | {}, page: number = 0, size: number = 10): Promise<GetSystemErrorLogsResponse> => {
        const url = `api/v1/portal/cms/dashboards/get-error-logs?page=${page}&size=${size}`;
        return postData<GetSystemErrorLogsResponse>(url, data);
    };

    const postGetErrorLog = async (data: GetSystemErrorLogRequest): Promise<GetSystemErrorLogResponse> => {
        const url = `api/v1/portal/cms/dashboards/get-error-log`;
        return postData<GetSystemErrorLogResponse>(url, data);
    };

    // 발간물 통계 관련
    const postGetPublicationStatsDaily = async (data: GetPublicationStatsRequest): Promise<GetPublicationStatsResponse> => {
        const url = `/api/v1/portal/cms/publications/statistic/daily`;
        return postData<GetPublicationStatsResponse>(url, data);
    };

    const postGetPublicationStatsWeekly = async (data: GetPublicationStatsRequest): Promise<GetPublicationStatsResponse> => {
        const url = `/api/v1/portal/cms/publications/statistic/weekly`;
        return postData<GetPublicationStatsResponse>(url, data);
    };

    const postGetPublicationStatsMonthly = async (data: GetPublicationStatsRequest): Promise<GetPublicationStatsResponse> => {
        const url = `/api/v1/portal/cms/publications/statistic/monthly`;
        return postData<GetPublicationStatsResponse>(url, data);
    };

    const postGetPublicationStatsDailyCsv = async (data: GetPublicationStatsRequest): Promise<CSVResponse> => {
        const url = `/api/v1/portal/cms/publications/statistic/daily/csv`;
        return postCSVData<CSVResponse>(url, data);
    };

    const postGetPublicationStatsWeeklyCsv = async (data: GetPublicationStatsRequest): Promise<CSVResponse> => {
        const url = `/api/v1/portal/cms/publications/statistic/weekly/csv`;
        return postCSVData<CSVResponse>(url, data);
    };

    const postGetPublicationStatsMonthlyCsv = async (data: GetPublicationStatsRequest): Promise<CSVResponse> => {
        const url = `/api/v1/portal/cms/publications/statistic/monthly/csv`;
        return postCSVData<CSVResponse>(url, data);
    };

    // 코드관리
    const postGetCodes = async (data: GetCodesRequest): Promise<Codes[]> => {
        const url = `/api/v1/portal/cms/codes/get-codes`;
        return postData<Codes[]>(url, data);
    };

    const postGetCode = async (data: GetCodeRequest): Promise<Code> => {
        const url = `/api/v1/portal/cms/codes/get-code`;
        return postData<Code>(url, data);
    };

    const postCreateCode = async (data: CreateCodeRequest): Promise<any> => {
        const url = `/api/v1/portal/cms/codes/create-code`;
        return postData<any>(url, data);
    };

    const postUpdateCode = async (data: UpdateCodeRequest): Promise<any> => {
        const url = `/api/v1/portal/cms/codes/update-code`;
        return postData<any>(url, data);
    };

    const postDeleteCode = async (data: DeleteCodeRequest): Promise<any> => {
        const url = `/api/v1/portal/cms/codes/delete-code`;
        return postData<any>(url, data);
    };

    // 코드상세 전용 API (ISO)
    const postUpdateCodeDetail = async (data: UpdateCodeRequest): Promise<any> => {
        const url = `/api/v1/ISO/cms/codeManagement/UpdateCode`;
        return postData<any>(url, data);
    };

    const postDeleteCodeDetail = async (data: DeleteCodeRequest): Promise<any> => {
        const url = `/api/v1/ISO/cms/codeManagement/DeleteCode`;
        return postData<any>(url, data);
    };

    const postUpdateCodeDisplayOrder = async (data: UpdateCodeDisplayOrderRequest[]): Promise<any> => {
        const url = `/api/v1/portal/cms/codes/update-code-display-order`;
        return postData<any>(url, data);
    };

    //refeshToken
    const postRefreshToken = async () => {
        const url = '/api/v1/portal/cms/users/refresh-token';
        return await postData<{
            token: string;
            isRefresh: 'Y' | 'N';
            message: string;
        }>(url, {});
    };
    return {
        postBanners,
        postBanner,
        getBannerImage,
        postCreateBanner,
        postUpdateBanner,
        postDeleteBanner,
        postGetPopups,
        postGetPopup,
        postCreatePopup,
        postUpdatePopup,
        postDeletePopup,
        postCreatePublication,
        postUpdatePublication,
        postDeletePublication,
        postPublicationDetail,
        postGetPublicationCategory,
        postGetStdScheduleSites,
        postGetStdScheduleSite,
        postUpdateStdScheduleSite,
        postGetStdSchedules,
        postGetStdSchedule,
        postUpdateStdSchedule,
        postCreateStdSchedule,
        postUpdateStdScheduleDetail,
        postDeleteStdScheduleDetail,
        postGetContentCodes,
        postGetContentCurrent,
        postContentVersions,
        postContentDetail,
        postUpdateContent,
        postDeleteContent,
        postGetPrivacys,
        postGetPrivacy,
        postCreatePrivacy,
        postUpdatePrivacy,
        postDeletePrivacy,
        postUserInfos,
        postUserNotTTAStaffInfos,
        postUserInfoDetail,
        postMaskedUserInfo,
        postUserInfoAuditLog,
        postUserDelete,
        postUserCreate,
        postUpdateUserInfo,
        postGetStaffInfos,
        postGetPublications,
        postGetVideos,
        postGetVideo,
        postDeleteVideo,
        postCreateVideo,
        postUpdateVideo,
        // postGetNoticeSiteShows,
        // postGetNoticeSiteShow,
        // postUpdateNoticeSiteShow,
        postGetBoardSiteShows,
        postGetBoardSiteShow,
        postUpdateBoardSiteShow,
        postDeleteBoard,
        postGetAnswers,
        postGetBoard,
        postCreateBoard,
        postUpdateBoard,
        postGetBoards,
        postCreateFaq,
        postCreateAnswers,
        postCreateQnaAnswers,
        postUpdateBoardShowFlag,
        postUpdateAnswer,
        postUpdateFaq,
        postGetFaqClass,
        postGetIps,
        postCreateIpInfo,
        postUpdateIpInfo,
        postDeleteIpInfo,
        postGetIp,
        postUserInfoAuditLogs,
        postMasterInfos,
        postChangeMaster,
        postGetAuths,
        postCreateAuth,
        postDeleteAuth,
        postGetAuth,
        postGetAllAuthMenus,
        postUpdateAuth,
        postGetMenus,
        postGetCmsMenus,
        postGetUserMenusAuth,
        postGetCmsMenusAuth,
        postCreateMenuAuth,
        postUpdateMenuAuth,
        postUpdateMenuDisplayOrderAuth,
        postGetMenuContent,
        postDeleteMenuAuth,
        postGetManagerAuths,
        postGetManagersAuths,
        postCreateManagerAuths,
        postDeleteManagerAuths,
        postGetMenuDetails,
        postUpdateMenu,
        postGetMenuAuths,
        postGetVideoTypes,
        postGetVisitorStatsDaily,
        postGetVisitorStatsWeekly,
        postGetVisitorStatsMonthly,
        postGetVisitorStatsDailyCsv,
        postGetVisitorStatsWeeklyCsv,
        postGetVisitorStatsMonthlyCsv,
        postGetOsStats,
        postGetBrowserStats,
        postGetSystemStatus,
        postGetLoginLogs,
        postGetErrorLogs,
        postGetErrorLog,
        postGetPublicationStatsDaily,
        postGetPublicationStatsWeekly,
        postGetPublicationStatsMonthly,
        postGetPublicationStatsDailyCsv,
        postGetPublicationStatsWeeklyCsv,
        postGetPublicationStatsMonthlyCsv,
        postGetCodes,
        postGetCode,
        postCreateCode,
        postUpdateCode,
        postDeleteCode,
        postUpdateCodeDisplayOrder,
        postRefreshToken,
        postGetContents,
        getContent,
        deleteContent,
        postGetFamilySites,
        updateContent,
    };
};
