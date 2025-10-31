import { PublicationRequestDTO, UpdateContentDTO, UpdateStdScheduleSiteDTO, UserDetails } from './portals/types';

export interface LoginRequest {
    loginId: string;
    password: string;
}

export interface PaginationRequest {
    page: number;
    size: number;
    sort: string[];
}

export interface ScheduleSearchRequest {
    siteName: string;
    searchDate: string;
}

export interface SearchRequest {
    type: string; // The type of search (e.g., "제목")
    keyword: string; // The search keyword (e.g., "흥미로운")
}

export interface BannerRequest {
    siteCodeId: number;
    // type: string;
    searchType: string;
    keyword: string;
}

export interface postBannerRequest {
    bannerId: number;
}

export interface DeleteBannerRequest {
    bannerId: number; // ID of the banner to delete
}

export interface BannerRequestDTO {
    siteCodeId: number;
    // type: string;
    activeFlag: string; // "Y" or "N"
    title: string;
    url: string;
    displayOrder: number;
    contents: string[];
}

export interface BannerRequestUpdateDTO {
    siteCodeId: number;
    bannerId: number;
    // type: string;
    activeFlag: string; // "Y" or "N"
    title: string;
    url: string;
    displayOrder: number;
    contents: any[];
    deleteContentIds: string[];
}

export interface PopupSearchRequest {
    siteCodeId: number;
    searchType: string; // e.g., "title"
    keyword: string; // The search keyword (e.g., "테스")
}

export interface PopupGetRequest {
    popupId: number;
}

export interface PopupRequestDTO {
    displayOrder: number;
    title: string;
    startDate: string;
    endDate: string;
    notAgainFlag: string;
    url: string;
}
export interface PopupRequestEditDTO {
    popupId: number;
    displayOrder: number;
    title: string;
    startDate: string;
    endDate: string;
    notAgainFlag: string;
    activeFlag: string;
    deleteFileIds: number[];
    url: string;
}

export interface DeletePopupRequest {
    popupId: number;
}

export interface StdScheduleSiteRequest {
    showFlagId: number;
}

export interface UpdateStdScheduleSiteRequest {
    // reqDTO: UpdateStdScheduleSiteDTO;
    // userDetails: UserDetails;
    showFlagId: number;
    showFlag: string; // "Y" or "N"
}

export interface StdSchedulesRequest {
    siteCodeId: number;
    searchType: string; // e.g., "title"
    keyword: string;
}

export interface StdScheduleRequest {
    stdScheduleId: number;
}

// export interface UpdateStdScheduleDTO {
//     stdScheduleId: number;
//     potShowFlag: string; // "Y" or "N"
// }

export interface UpdateStdScheduleRequest {
    stdScheduleId: number;
    potShowFlag: string; // "Y" or "N"
}

export interface CreateStdScheduleRequest {
    title: string;
    siteCodeId: number;
    potShowFlag: string;
    url: string;
    startDate: string;
    endDate: string;
    summary: string;
}

export interface UpdateStdScheduleDetailRequest {
    stdScheduleId: number;
    title: string;
    siteCodeId: number;
    potShowFlag: string;
    url: string;
    startDate: string;
    endDate: string;
    summary: string;
}

export interface DeleteStdScheduleRequest {
    siteCodeId: number;
    stdScheduleId: number;
}

export interface GetContentCurrentRequest {
    contentType: number;
}

export interface UpdateContentRequest {
    contentType: number;
    content: string; // Rich text content to update
}

export interface UpdateContent2Request {
    contentType: number;
    content: string; // Rich text content to update
    contentId: number;
    contentTypeName: string;
}

export interface DeleteContentVersionRequest {
    contentId: number;
}

export interface PrivacysRequest {
    siteCodeId: number;
    searchType: string; // e.g., "title"
    keyword: string; // Search keyword
    activeFlag: string; // Search keyword
}

export interface PrivacyRequest {
    privacyPolicyId: number;
}

export interface PublicationsRequest {
    searchType: string; // e.g., "title"
    keyword: string; // Search keyword
    mainSection: number; // Main section ID
    subSection: number; // Sub-section ID
    category: number | '' | null; // Category ID
}

export interface PublicationDetailRequest {
    publicationId: number;
}

export interface VideosRequest {
    searchType: string; // e.g., "title"
    keyword: string; // Search keyword
    videoType: string | ''; // Video type ID
}

export interface VideoRequest {
    videoId: number;
}

export interface CreateVideoRequest {
    videoType: number; // Type of the video
    publishedDate: string; // ISO 8601 format
    title: string; // Title of the video
    activeFlag: string; // "Y" or "N"
    url: string; // Video URL
}

export interface UpdateVideoRequest {
    videoId: number; // ID of the video to update
    videoType: string; // Type of the video
    publishedDate: string; // ISO 8601 format
    title: string; // Title of the video
    activeFlag: string; // "Y" or "N"
    url: string; // Video URL
    pinnedFlag: string; // "Y" or "N"
}

export interface PublicationCategoryRequest {
    subSectionId: number;
}

// export interface NoticeSiteShowRequest {
//     showFlagId: number;
// }

// export interface NoticeSiteShowUpdateRequest {
//     showFlagId: number;
//     showFlag: string;
// }

export interface BoardSiteShowRequest {
    boardType: number;
    showFlagId: number;
}

export interface BoardSiteShowUpdateRequest {
    boardType: number;
    showFlagId: number;
    showFlag: string;
}

export interface DeleteBoardRequest {
    boardId: number; // ID of the board to delete
}

export interface GetAnswersRequest {
    boardId: number; // ID of the board to fetch answers for
}

export interface CreateAnswersRequest {
    boardId: number;
    answer: string; // ID of the board to fetch answers for
}

export interface UpdateBoardShowFlagRequest {
    boardId: number;
    siteCodeId: number;
    boardType: number;
    potShowFlag: string;
}

export interface CreatePublicationRequest {
    files: File[];
    reqDTO: PublicationRequestDTO;
}

export interface ContentVersionsRequest {
    contentType: number; // Type of the content being requested
}

export interface GetContentRequest {
    contentId: number; // Unique ID of the content being requested
}

export interface CreatePrivacyRequest {
    siteCodeId: number; // ID of the site where privacy policy is created
    title: string; // Title of the privacy policy
    content: string; // Content of the privacy policy (rich text)
    activeFlag: string; // Whether the privacy policy is active
    displayOrder: number | string; // Display order of the privacy policy
}
export interface UpdatePrivacyRequest {
    privacyPolicyId: number; // ID of the privacy policy being updated
    title: string; // Updated title of the privacy policy
    content: string; // Updated content of the privacy policy (rich text)
    activeFlag: string; // Whether the privacy policy is active
    displayOrder: number | string; // Display order of the privacy policy
}

export interface DeletePrivacyRequest {
    privacyPolicyId: number; // ID of the privacy policy being deleted
}

export interface GetUserInfosRequest {
    searchType: string; // Type of search
    keyword: string; // Search keyword (can be empty)
    ttaStaffFlag: string; // Whether the user is a TTA staff member
}

export interface GetUserNotTTAStaffRequest {
    searchType: string; // Type of search
    keyword: string; // Search keyword (can be empty)
}

export interface GetUserInfoDetailRequest {
    loginId: string;
}

export interface UserDeleteRequest {
    targetLoginId: string;
}

export interface UserCreateRequest {
    loginId: string;
    name: string;
}

export interface AuditLogRequest {
    purpose: string;
    taskUserIp: string;
    targetUser: string;
}

export interface UserInfoAuditLogRequest {
    siteCodeId: number;
    taskType: string;
    searchType: string;
    keyword: string;
}

export interface UpdateUserInfoRequest {
    targetLoginId: string;
    ttaStaffFlag: string;
    department: string;
    position: string;
}

export interface GetStaffInfosRequest {
    searchType: string;
    keyword: string;
    excludeMaster: string;
}

/////////////////////////////////////////////////////
export interface RoadmapsRequest {
    masterCategory: number;
    searchType: string;
    keyword: string;
}

export interface RequestRoadmap {
    masterId: number;
}

export interface RequestCodeId {
    upCodeId: number;
}

export interface RoadmapsDetailsRequest {
    masterId: number;
    searchType: string;
    keyword: string;
}

export interface RoadmapsDetailRequest {
    detailId: number;
}

export interface RoadmapDetailsUpdateDTORequest {
    detailId: number;
    title: string;
    subCodeId: number;
    writer: string; // "Y" or "N"
    department: string;
}

export interface RoadmapDetailsCreateDTORequest {
    title: string;
    subCodeId: number;
    writer: string; // "Y" or "N"
    department: string;
    masterId: number;
}

export interface DeleteRoadmapsDetailsRequest {
    detailId: number;
}

export interface RoadmapRequestUpdateDTO {
    masterId: number;
    publishedDate: string;
    mainCodeId: number;
    activeFlag: string; // "Y" or "N"
    fileDeleteFlag: string;
}

export interface RoadmapRequestCreateDTO {
    masterCategory: number;
    publishedDate: string;
    activeFlag: string; // "Y" or "N"
    mainCodeId: number;
}

export interface DeleteRoadmapsRequest {
    masterId: number;
}

export interface UtilizationmapsRequest {
    masterCategory: number;
    searchType: string;
    keyword: string;
}

export interface UtilizationmapRequest {
    masterId: number;
}

export interface UtilizationmapsRequestUpdateDTO {
    masterId: number;
    publishedDate: string;
    title: string;
    mainCodeId: number;
    activeFlag: string; // "Y" or "N"
}

export interface UtilizationmapsRequestCreateDTO {
    masterCategory: number;
    publishedDate: string;
    title: string;
    activeFlag: string; // "Y" or "N"
    mainCodeId: number;
}

export interface DeleteUtilizationmapsRequest {
    masterId: number;
}

export interface UtilizationmapsDetailsRequest {
    masterId: number;
    searchType: string;
    keyword: string;
}

export interface GetModelRequest {
    upCodeId: number;
}

export interface DeleteModelRequest {
    modelId: number;
}

export interface UpdateIconImgRequest {
    modelId: number;
}

export interface UpdateColorRequest {
    modelId: number;
    color: string;
}

export interface UpdateActiveFlagRequest {
    modelId: number;
    activeFlag: string;
}

export type UpdateDisplayOrderRequest = {
    modelId: number;
    displayOrder: number;
}[];

export interface UpdateModelRequest {
    codeId: number;
    flag: string;
}

export type UpdateViewModelRequest = {
    codeId: number;
    flag: string;
}[];

export interface getModelDropDownRequest {
    upCodeId: number;
}

export interface getLevelDropDownRequest {
    modelId: number;
    lv: number;
    upLevelId: number | null;
}

export interface updateClassificationRequest {
    updateList: Level[];
    deleteLevelList: number[];
}

export interface Level {
    modelId: number;
    upLevelId: number | null;
    levelId: number | null;
    lv: number;
    name: string;
    displayOrder: number;
    isClassification: 'Y' | 'N';
    children: Level[];
}

export interface getClassificationLevelsRequest {
    modelId: number;
}

export interface getLevelEntrysRequest {
    levelId: number;
}

export type UpdateLevelEntrysDisplayOrderRequest = {
    entryId: number;
    displayOrder: number;
}[];

export interface UpdateDatasRequest {
    stdNum: string;
}

export interface UpdateCSVFileRequest {
    modelId: number;
}

export interface GetAiNavigatorRequest {
    modelId: number;
    stdOrg: string;
}

export interface GetViewModelsRequest {
    upCodeId: number;
}

export interface GetEntryRequest {
    keyword: string;
}

export interface UpdateEntryRequest {
    entryId: number;
    // stdOrg: string | null;
    stdOrg1: string | null;
    stdOrg2: string | null;
    stdOrg3: string | null;
    stdNum: string;
    stdName: string;
    stdDesc: string;
    url: string | null;
    acceptedYear: string;
    fusionService: number | null;
    // displayOrder: number;
}

export interface DeleteEntryRequest {
    entryId: number;
}

export interface CreateEntryRequest {
    modelId: number;
    levelId1: number;
    levelId2: number;
    levelId3: number;
    levelId4: number;
    levelId5: number;
    categoryId: number;
    stdOrg: string;
    stdOrg1: string;
    stdOrg2: string;
    stdOrg3: string;
    stdNum: string;
    stdName: string;
    stdDesc: string;
    url: string;
    acceptedYear: string;
    fusionService: number;
    displayOrder: number;
}

export interface CreateModelRequest {
    techDivId: number;
    color: string;
    activeFlag: string;
}

export interface KeywordLinksRequest {
    techFieldId: number;
    subCodeId: number | null;
    searchType: string | '';
    keyword: string | '';
}

export interface KeywordLinkRequest {
    keywordLinkId: number;
}

export interface IctPlanVersionRequest {
    subCodeNm: string;
    techFieldNm: string;
}

export interface IctPlanDetailRequest {
    ictPlanMasterId: number;
    subCodeNm: string;
    techFieldNm: string;
}

export interface CreateRoadmapLinkRequest {
    techFieldId: number;
    levelId: number | null;
    levelId1: number | null;
    levelId2: number | null;
    levelId3: number | null;
    levelId4: number | null;
    levelId5: number | null;
    levelId6: number | null;
    levelId7: number | null;
    version: number;
    ictDetailId: number | string | null;
    targetTechName: string | '';
    startPage: number | null;
    endPage: number | null;
}

export interface CreateStrategyLinkRequest {
    techFieldId: number;
    levelId: number | null;
    levelId1: number | null;
    levelId2: number | null;
    levelId3: number | null;
    levelId4: number | null;
    levelId5: number | null;
    levelId6: number | null;
    levelId7: number | null;
    version: number | null;
    ictDetailId: number | string | null;
    targetTechName: string | '';
    focusedStdItems: {
        itemName: string;
        startPage: number;
        endPage: number;
    }[];
}

export interface UpdateKeywordRoadmapLinkRequest {
    keywordLinkId: number;
    techFieldId: number;
    version: number;
    ictDetailId: number | null;
    targetTechName: string | null;
    startPage: number | null;
    endPage: number | null;
}

export interface UpdateKeywordStrategyLinkRequest {
    keywordLinkId: number;
    techFieldId: number;
    version: number;
    ictDetailId: number | null;
    targetTechName: string | null;
    startPage: number | null;
    endPage: number | null;

    focusedStdItems: {
        focusedStdItemId: number;
        itemName: string;
        startPage: number;
        endPage: number;
    }[];
    deleteFocusedStdItemIds: number[];
}

export interface FusionServiceEntryRequest {
    fusionService: number;
    searchType: string | '';
    keyword: string | '';
}

export interface DeleteKeywordLinkRequest {
    keywordLinkIds: number[];
}

export interface UpdateDataLevelsRequest {
    levelId: number;
    categoryId: number;
}

export interface GetBoardSiteShowsRequest {
    boardType: number;
}

export interface GetBoardRequest {
    boardId: number;
    siteCodeId: number;
    boardType: number;
    faqClass: number | null;
}

export interface GetBoardsRequest {
    siteCodeId: number;
    boardType: number;
    searchType: string;
    keyword: string;
    startDate: string | null;
    endDate: string | null;
}

export interface CreateBoardRequest {
    siteCodeId: number;
    boardType: number;
    title: string;
    content: string;
    faqClass: number | null;
    processStatus: number | null;
    potShowFlag: string;
    pinnedFlag: string;
}

export interface UpdateBoardRequest {
    boardId: number;
    siteCodeId: number;
    boardType: number;
    title: string;
    content: string;
    faqClass: number;
    processStatus: number;
    secretFlag: string;
    potShowFlag: string;
    pinnedFlag: string;
    deleteFileId: number[];
}

export interface GetIpsRequest {
    searchType: string | null;
    keyword: string | null;
    permitFlag: string | null;
}

export interface GetIpRequest {
    ipId: number;
}

export interface CreateIpInfoRequest {
    name: string;
    ipAddr: string;
    permitFlag: string;
}

export interface UpdateIpInfoRequest {
    ipId: number;
    name: string;
    ipAddr: string;
    permitFlag: string;
}

export interface DeleteIpInfoRequest {
    ipId: number;
}

export interface SurveysRequest {
    category: string | number | null;
    activeFlag: string | null;
    surveyName: string | null;
}

export interface CreateSurveyRequest {
    category: number;
    activeFlag: string;
    surveyName: string | null;
    guideText: string | null;
}

export interface GetSurveyQuestionOptionsRequest {
    upCodeId: number;
}

export interface UpdateSurveyRequest {
    surveyId: number;
    category: number;
    activeFlag: string;
    surveyName: string | null;
    guideText: string | null;
}

export interface GetSurveyRequest {
    surveyId: number;
}

export interface GetSurveyCategoryRequest {
    upCodeId: number;
}

export interface GetSurveyStatisticRequest {
    surveyId: number;
    startDate: string;
    endDate: string;
}

export interface UpdateSurveyDetailRequest {
    updateList: UpdateSurveyDetails;
    deletedOptionIdList: number[];
    deletedQuestionIdList: number[];
}

export interface UpdateSurveyDetails {
    surveyId: number;
    questions: SurveyUpdateDetail[];
}

export interface SurveyUpdateDetail {
    questionId: number | null;
    questionNum: number;
    type: number;
    content: string;
    options: OptionUpdateDetail[] | null;
    etcYn: string | null;
    requiredYn: string | null;
    multiYn: string | null;
    satisfactionLv: number | null;
}

export interface OptionUpdateDetail {
    optionId: number | null;
    optionNum: number;
    content: string;
}

export interface GetSurveyDetailRequest {
    surveyId: number;
}

export interface CreateSurveyDetailRequest {
    surveyId: number;
    surveyDetails: SurveyDetail[];
}

interface SurveyDetail {
    // questionId: number | null;
    num: number;
    type: number;
    content: string;
    optionDetails: OptionDetail[] | null;
    satisfactionLv: number | null;
    etcYn: string | null;
    requiredYn: string | null;
    multiYn: string | null;
}

interface OptionDetail {
    num: number;
    content: string;
}

export interface ChangeMasterRequest {
    oldMasterLoginId: string;
    newMasterLoginId: string;
}

export interface DeleteSurveyRequest {
    surveyId: number;
}

export interface CreateAuthRequest {
    authName: string;
    cmsMenuIds: number[];
}

export interface DeleteAuthRequest {
    authId: number;
}

export interface GetAuthRequest {
    authId: number;
}

export interface GetManagerAuthsRequest {
    targetLoginId: string; // Login ID of the target manager
}

export interface GetManagersAuthsRequest {
    searchType: string; // Login ID of the target manager
    keyword: string; // Login ID of the target manager
}

export interface ManagerAuthsRequest {
    targetLoginId: string; // Login ID of the manager whose authorizations are to be deleted
    authIds: number[]; // List of authorization IDs to be removed
}

export interface CreateFaqRequest {
    title: string; // Title of the FAQ
    question: string; // FAQ question
    answer: string; // FAQ answer
    faqClass: number; // FAQ answer
    potShowFlag: string; // FAQ potShowFlag
    pinnedFlag: string; // FAQ pinnedFlag
}

export interface UpdateAnswerRequest {
    answerId: number; // ID of the answer to update
    answer: string; // Updated answer text
}

export interface UpdateFaqRequest {
    boardId: number; // ID of the answer to update
    title: string; // Updated title
    question: string; // Updated question text
    answerId: number; // Updated answerId text
    answer: string; // Updated answer text
    faqClass: number; // Updated answer text
    potShowFlag: string; // Updated potShowFlag
    pinnedFlag: string; // Updated pinnedFlag
}

export interface GetMenuRequest {
    cmsMenuId: number;
}

export interface UpdateMenuRequest {
    cmsMenuId: number;
    activeFlag: string;
    upMenuId: number;
}

export interface DeleteDetailsUtilizationmapsRequest {
    detailId: number;
}

export interface UtilizationmapsDetailCreateDTORequest {
    masterId: number;
    title: string;
    subCodeId: number;
    writer: string;
    department: string;
}

export interface UtilizationmapsDetailUpdateDTORequest {
    detailId: number;
    title: string;
    subCodeId: number;
    writer: string;
    department: string;
}

export interface CreateMaintenanceRequest {
    startDate: string;
    endDate: string;
    content: string;
}

export interface GetPopularityEntryRequest {
    entryId: number;
}

export interface GetStandardStructureDataDashboardRequest {
    upCodeId: number;
    startYear: number;
    endYear: number;
}

export interface GetStandardVariationTrendRequest {
    upCodeId: number;
    startYear: number;
    endYear: number;
}

export interface GetLoginLogsRequest {
    searchType: string;
    keyword: string | null;
    startDate: string;
    endDate: string;
}

export interface GetSystemErrorLogsRequest {
    searchType: string;
    keyword: string | null;
    startDate: string;
    endDate: string;
}

export interface GetSystemErrorLogRequest {
    errorId: number;
}

export interface GetStatisticsUserActivityRequest {
    type: string;
    // date: string;
    startDate: string;
    endDate: string;
}

export interface GetStatisticsDataReportRequest {
    type: string;
    // date: string;
    startDate: string;
    endDate: string;
}

export interface GetStatisticsVisitorAffiliationRequest {
    type: string;
    // date: string;
    startDate: string;
    endDate: string;
}

export interface GetStatisticsPurposeRequest {
    type: string;
    // date: string;
    startDate: string;
    endDate: string;
}

export interface GetPopularityEntrysRequest {
    type: string;
    // date: string;
    startDate: string;
    endDate: string;
}

export interface GetCodesRequest {
    codeId: number;
}

export interface GetCodeRequest {
    codeId: number;
}

export interface CreateCodeRequest {
    upCodeId: number;
    codeNameKr: string;
    activeFlag: string;
}

export interface UpdateCodeRequest {
    codeId: number;
    codeNameKr: string;
    activeFlag: string;
}

export interface UpdateCodeDetailRequest {
    noList: string;
    useYn: string;
    dataName: string;
}

export interface UpdateCodeDisplayOrderRequest {
    codeId: number;
    displayOrder: number;
}

export interface DeleteCodeRequest {
    codeId: number;
}

export interface DeleteCodeDetailRequest {
    no: number;
}
