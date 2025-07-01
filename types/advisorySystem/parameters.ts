/// 회원관리 - 기업
export interface GetCompsRequestDTO {
    compName: string | null;
    compNum: string | null;
    name: string | null;
    username: string | null;
    notApproveFlag: string | null;
}

export interface GetCompUsersRequestDTO {
    memberId: string;
    memberName: string;
    isManagerChangeFlag: 'Y' | 'N';
    isManager: 'Y' | 'N';
}

export interface DownloadExcelRequestDTO extends GetCompsRequestDTO {
    compList: number[];
}

export interface GetCompIdRequestDTO {
    compId: number;
}

export interface UpdateCompStatusRequestDTO {
    compId: number;
    status: number;
    rejectReason: string | null;
}

/// 회원관리 - 기업 담당자
export interface GetCompManagersRequestDTO {
    name: string | null;
    department: string | null;
}

export interface GetCompManagerRequestDTO {
    memberId: string | null;
}

export interface UpdateCompManagerStatusRequestDTO extends GetCompManagerRequestDTO {
    status: number;
    notes: string | null;
}
export interface UpdateExpertManagerStatusRequestDTO extends GetExpertIdRequestDTO {
    status: 358 | 359;
    notes: string | null;
}

export interface DownloadExcelCompManagerRequestDTO extends GetCompManagersRequestDTO {
    memberIds: CompManagerMemberId[];
}

export interface CompManagerMemberId {
    memberId: string;
}

/// 회원관리 - 전문가
export interface GetExpertsRequestDTO {
    name: string | null;
    userId: string | null;
    cnsutAreas: string | null;
    currentWorkplace: string | null;
    notApproveFlag: string | null;
}

export interface GetExpertIdRequestDTO {
    expertId: string;
}

export interface GetAllMainCateRequestDTO {
    codeId: number | null;
}

export interface UpdateExpertStatusRequestDTO extends GetExpertIdRequestDTO {
    status: number;
    rejectReason: string;
}

export interface UpdateExpertAdditionalInfoRequestDTO extends GetExpertIdRequestDTO {
    publicFlag: number;
    type: number;
    cate: number;
    additionalInfo: string;
    recognizedExpert: string | null | any;
    others: string | null | any;
    additionalFlag: 299 | 300;
}

export interface DownloadExcelExpertRequestDTO extends GetExpertsRequestDTO {
    expertList: string[];
}

/// 회원관리 - 관리자
export interface GetAdminsRequestDTO {
    adminId: string | null;
    department: string | null;
    phoneNumber: string | null;
}

export interface CreateAdminTransferRequestDTO {
    originAdminId: string;
    targetAdminId: string;
}

/// 회원관리 - 개인정보 열람이력 목록 조회
export interface GetUserInfoAuditLogsRequestDTO {
    taskType: string;
    searchType: string;
    keyword: string;
}

// 자문관리-자문일정
export interface GetSchedulesRequestDTO {
    adminId: string;
    year: number;
    month: number;
}

export interface GetScheduleRequestDTO {
    scheduleId: number;
    cnsutId: number;
}

export interface GetSchedulesDetailRequestDTO {
    date: string;
}

export interface GetCnsutCompListRequestDTO {
    compName: string;
}

export interface GetSelectCompCnstListRequestDTO {
    compId: number;
}

export interface CreateScheduleRequestDTO {
    cnsutId: number;
    title: string;
    stdScheduleStart: string;
    startTime: string;
    endTime: string;
    launchFlag: string;
    place: string;
    expertId: number;
    potShowFlag: string;
    cnsutFee: number;
    type: number;
}

export interface UpdateScheduleRequestDTO {
    scheduleId: number;
    progressStatus: number;
}

export interface GetCnsutAppRequestDTO {
    cnsutId: number;
    compName: string;
    applicationTilte: string;
    adminName: string;
    cnsutDate: string;
}

export interface GetCnsutsAppStatisticsRequestDTO {
    cnsutDate: string;
}

export interface CateLists {
    mainCateId: number;
    subCateId: number;
}

export interface GetCnsutExpertsRequestDTO {
    cateList: CateLists[];
    expertName: string;
}

export interface GetSchedulesStatisticsRequestDTO {
    year: number;
    month: number;
}

// 자문관리-신청자문관리
export interface CnsutIdRequestDTO {
    cnsutId: number;
}

export interface CnsutsExcelRequestDTO {
    compName: string;
    applicationTitle: string;
    adminName: string;
    cnsutDate: string;
}

export interface UpdateCnsutStatusRequestDTO {
    cnsutId: number;
    status: number;
    rejectReason: string | null;
}
export interface UpdateCnsutSchedulesRequestDTO {
    scheduleId: number;
    cnsutId: number;
    title: string;
    stdScheduleStart: string;
    startTime: string;
    endTime: string;
    lunchFlag: string;
    place: string;
    expertId: number;
    potShowFlag: string;
    type: number;
    cnsutFee: number;
}

export interface CreateCnsutMngRequestDTO {
    cate: number;
    adminId: string;
    adminNotes: string;
    cnsutId: number;
    approvalDate: string;
}

export interface UpdateCnsutAppRequestDTO {
    // "cnsutId": 20,
    // "applicationTitle": "SDN 기반 공통 플랫폼 적용 장비 개발",
    // "desiredDateFirst": "2020-03-01",
    // "desiredDateSecond": "2021-03-01",
    // "expectedParticipantsCnt": 20,
    // "applicationBackground": "아주 오랜 옛날부터 계획되었던 것입니다.",
    // "requestDetails": "스타트업 기업으로 시장, 기업, 제품의 동향자료 파악",
    // "targetTechStd": "제품 및 서비스 : 진행 중인 개발 제품/서비스 활용, 개발 및 상용화 일정",
    // "ongoingGovProjects": "개발부서에서 웹사이트 구축 사업 진행"
    cnsutId: number;
    applicationTitle: string;
    desiredDateFirst: string;
    desiredDateSecond: string;
    expectedParticipantsCnt: number;
    applicationBackground: string;
    requestDetails: string;
    targetTechStd: string;
    ongoingGovProjects: string;
}

export interface UpdateCnsutMngRequestDTO {
    managementId: number;
    cnsutId: number;
    cate: number;
    adminId: string;
    adminNotes: string;
    deleteFiles: number[];
}

// 자문관리 - 자문결과관리
export interface GetCnsutResultRequestDTO {
    cnsutYear: string | null;
    compName: string | null;
    title: string | null;
    expertsNm: string | null;
    adminNm: string | null;
}

export interface UpdateCompCnsutRsltRequestDTO {
    cnsutId: number;
    scheduleId: number;
    participantCnt: number;
    content: string;
    deleteFiles?: number[];
}

export interface UpdateExpertsCnsutRsltRequestDTO {
    expertRsltId: number;
    mainIssue: string;
    etcRslt: string;
    cnsutFee: number;
    content: string;
    deleteFiles?: number[];
}

export interface CnsutRsltRequestDTO extends CnsutIdRequestDTO {
    scheduleId: number;
}

export interface DeleteCnsutSchedulesRequestDTO {
    scheduleId: number;
    cnsutId: number;
}

// 행사 일정 목록
export interface GetEventsRequestDTO {
    searchYear: number | null,
    title: string | null,
}

export interface GetEventRequestDTO {
    stdScheduleId: number,
}

export interface CreateEventRequestDTO {
    title: string,
    summary: string,
    url: string | null,
    potShowFlag: string,
    startDate: string,
    endDate: string,
}

export interface UpdateEventRequestDTO {
    stdScheduleId: number,
    title: string,
    summary: string,
    url: string,
    potShowFlag: string,
    startDate: string,
    endDate: string,
}

export interface DeleteEventRequestDTO {
    stdScheduleId: number,
}

export interface ExpertRsltIdRequestDTO {
    expertRsltId: number;
}

export interface CorpRsltIdRequestDTO {
    corpRsltId: number;
}

export interface AdminOpinionRequestDTO {
    adminId: string;
    specialNotes: string;
    reference: string;
    cnsutId: number;
    scheduleId: number;
}

// 자문관리-중단자문관리
export interface GetInterruptionCnsutRequestDTO {
    compName: string | null;
    title: string | null;
    year: string | null;
}

// 자문관리-기술분류관리
export interface GetTechCatesRequestDTO {
    searchType: string | null;
    keyword: string | null;
}

export interface GetTechCateDetailRequestDTO {
    codeId: number;
}

export interface UpdateTechCateDetailRequestDTO extends GetTechCateDetailRequestDTO {
    codeNameKr: string;
    startDate: string;
    endDate: string;
    activeFlag: string;
}

export interface CreateTechCateDetailRequestDTO {
    codeNameKr: string;
    startDate: string;
    endDate: string;
    activeFlag: string;
    copyTechCateId: number | null;
}

export interface GetMainCatesRequestDTO {
    techCateCodeId: number;
}

export interface UpdateMainCateDisplayOrderRequestDTO {
    codeId: number;
    direction: string;
    type: string;
}

export interface UpdateMainCateRequestDTO {
    codeId: number;
    codeNameKr: string;
    activeFlag: string;
}

export interface CreateMainCateRequestDTO {
    // techCateCodeId: number;
    codeNameKr: string;
    activeFlag: string;
}

export interface GetSubCatesRequestDTO {
    mainCateCodeId: number;
}

export interface UpdateSubCateRequestDTO {
    codeId: number;
    codeNameKr: string;
    activeFlag: string;
}

export interface CreateSubCateRequestDTO {
    // mainCateCodeId: number;
    codeNameKr: string;
    activeFlag: string;
}

// 정보관리 - 자문사례관리
export interface GetCaseManagementRequestDTO {
    cnsutYear: string;
    title: string;
    compName: string;
    content: string;
}

export interface GetCaseRequestDTO {
    caseId: number;
}

export interface CreateCaseRequestDTO {
    compName: string;
    createdDate: string;
    cnsutYear: number;
    title: string;
    content: string;
    caseCateReqDTOList: number[];
}

export interface UpdateCaseRequestDTO {
    caseId: number;
    createdDate: string;
    cnsutYear: number;
    title: string;
    content: string;
    caseCateReqDTOList: number[];
}

export interface DeleteCaseRequestDTO {
    caseId: number;
}

export interface UpdateCaseOrderRequestDTO {
    caseId: number;
    displayOrder: number;
}

// 정보관리 - 공지사항
export interface GetNoticesRequestDTO {
    keyword: string | '';
    searchType: string | '';
}

export interface GetNoticeRequestDTO {
    boardId: number;
}

export interface CreateNoticeRequestDTO {
    title: string;
    content: string;
    showFlag: string;
    pinnedFlag: string;
}

export interface UpdateNoticeRequestDTO {
    boardId: number;
    title: string;
    content: string;
    deleteFileIds: number[];
    potShowFlag: string;
    pinnedFlag: string;
}

export interface DeleteNoticeRequestDTO {
    boardId: number;
}

// 정보관리 - 자료실
export interface GetDataRoomRequestDTO {
    siteCodeId: number;
    boardType: number;
    mainCate: number | null;
    subCate: number | null;
    searchType: string | null;
    keyword: string | null;
}

export interface GetDataRoomDetailRequestDTO {
    boardId: number;
}

export interface GetCodeInfosRequestDTO {
    upCodeId: number;
}

export interface GetRepositoryLinkRequestDTO {
    siteCodeId: number;
    boardType: number;
    mainCate: number;
}

export interface UpdateRepositoryLinkRequestDTO {
    boardId: number;
    url: string;
}

export interface CreateRepositoryRequestDTO {
    siteCodeId: number;
    boardType: number;
    mainCate: number;
    subCate: number;
    publishedDate: string;
    title: string;
    content: string;
    downloadFlag: string;
}

export interface UpdateRepositoryRequestDTO {
    boardId: number;
    mainCate: number;
    subCate: number;
    publishedDate: string;
    title: string;
    content: string;
    downloadFlag: string;
    deleteFileIds: number[];
}

// 정보관리 - 팝업창 관리
export interface GetPopupWindowRequestDTO {
    siteCodeId: number;
    title: string;
    startDate: string;
    endDate: string;
    url: string;
    activeFlag: string;
}

export interface GetPopupWindowDetailRequestDTO {
    popupId: number;
}

export interface CreatePopupWindowRequestDTO {
    siteCodeId: number;
    title: string;
    url: string;
    positionX: number;
    positionY: number;
    sizeWidth: number;
    sizeHeight: number;
    startDate: string;
    endDate: string;
    notAgainFlag: string;
    activeFlag: string;
    content: string;
}

export interface UpdatePopupWindowRequestDTO {
    popupId: number;
    title: string;
    url: string;
    positionX: number;
    positionY: number;
    sizeWidth: number;
    sizeHeight: number;
    startDate: string;
    endDate: string;
    notAgainFlag: string;
    activeFlag: string;
    content: string;
    deleteFileIds: number[];
}

export interface DeletePopupWindowRequestDTO {
    popupId: number;
}

// 정보관리 - 서브배너 관리
export interface GetBannersRequestDTO {
    title: string;
    url: string;
}

export interface GetBannerRequestDTO {
    bannerId: number;
}

export interface CreateBannerRequestDTO {
    siteCodeId: number;
    title: string;
    url: string;
    activeFlag: string;
    displayOrder: number;
}

export interface UpdateBannerRequestDTO {
    bannerId: number;
    title: string;
    url: string;
    activeFlag: string;
    displayOrder: number;
    deleteFileIds: number[];
}
// 정보관리 - ICT 표준자문
export interface CreateAdvContentRequestDTO {
    cate: number;
    content: string;
}

export interface GetContentRequestDTO {
    cate: number;
}

export interface DeleteBannerRequestDTO {
    bannerId: number;
}

// 정보관리 - 통계조회
export interface GetCnsutStatisticsRequestDTO {
    year: number | null;
    type: string;
}

export interface GetCnsutStatisticsMenuRequestDTO {
    year: number | null;
    type: string;
    menuId: number | null;
}

// 자문관리-설문관리
export interface GetSurveysRequestDTO {
    title: string;
}

export interface GetSurveyRequestDTO {
    surveyId: number;
}

export interface UpdateSurveyRequestDTO {
    surveyId: number;
    title: string;
    postingStartDate: string;
    postingEndDate: string;
    activeFlag: string;
}

// export interface CreateSurveyRequestDTO {
//     title: string;
//     postingStartDate: string;
//     postingEndDate: string;
//     activeFlag: string;
// }

export interface CreateSurveyRequestDTO {
    title: string;
    postingStartDate: string;
    postingEndDate: string;
    activeFlag: string;
    copiedSurveyId: number | null;
}

export interface GetSurveyItemsRequestDTO {
    surveyId: number;
}

export interface SurveyItemRequestDTO {
    surveyItemId: number;
}

export interface DeleteSurveyRequestDTO {
    surveyId: number;
}

export interface DeleteSurveyItemRequestDTO extends DeleteSurveyRequestDTO {
    surveyItemId: number;
}

export interface UpdateSurveyItemRequestDTO {
    surveyItemId: number;
    respType: number;
    // respTypeNm: string;
    activeFlag: string;
    duplicateRespFlag: string;
    itemQuestion: string;
    surveyId: number;
    surveyItemOptionList: {
        optionId: number;
        surveyItemId: number;
        num: number;
        content: string;
        activeFlag: string;
        inputFlag: string;
    }[];
}

export interface CreateSurveyItemRequestDTO {
    respType: number;
    // respTypeNm: string;
    activeFlag: string;
    duplicateRespFlag: string;
    itemQuestion: string;
    surveyId: number;
    surveyItemOptionList: {
        // optionId: number;
        // surveyItemId: number;
        num: number;
        content: string;
        activeFlag: string;
        inputFlag: string;
    }[];
}

// 상담/메일관리 - 메일발송
export interface GetMembersRequestDTO {
    isCompany: string;
    memberId: string;
    name: string;
    email: string;
    sortNm: string;
    sort: string;
    mainCateInfoList: {
        mainCateId: number;
        subCateInfoList: {
            subCateId: number;
        }[];
    }[];
}

export interface GetMailTemplatesRequestDTO {
    isCompany: string;
    memberId: string;
    name: string;
    email: string;
    sortNm: string;
    sort: string;
    mainCateInfoList: {
        mainCateId: number;
        subCateInfoList: {
            subCateId: number;
        }[];
    }[];
}

// 상담/메일관리 - 수신거부 관리
export interface GetUnsubscribeMembersRequestDTO {
    name: string | null;
    memberId: string | null;
    email: string | null;
}

export interface UpdateUnsubscribeRequestDTO {
    userInfoList: {
        memberId: string;
    }[];
}

// 상담/메일관리 - 자동발송메일내역
export interface GetAutoSendingMailsRequestDTO {
    title: string;
    email: string;
}

export interface GetAutoSendingMailRequestDTO {
    receiverId: number;
}

// 메일 - 템플릿
export interface GetMailTemplateRequest {
    mailTemplateId: number;
}

export interface CreateMailTemplateRequest {
    title: string;
    content: string;
}

export interface UpdateMailTemplateRequest extends CreateMailTemplateRequest {
    mailTemplateId: number;
}

export interface DeleteMailTemplateRequest {
    mailTemplateId: number;
}

export interface SendMailsRequest {
    title: string;
    content: string;
    reserveYn: string;
    reserveDate: string | null;
    email: string;
    mailReceiverList: {
        email: string;
        name: string;
    }[];
}

export interface GetFAQsRequest {
    title: string;
}

export interface GetFAQRequest {
    boardId: number;
}

export interface CreateFAQsRequest {
    title: string;
    content: string;
}

export interface UpdateFAQsRequest {
    boardId: number;
    title: string;
    content: string;
}

export interface DeleteFAQsRequest {
    boardId: number;
}

export interface GetQnAsRequest {
    processStatus: string | number;
    qnaType: string | number;
    title: string;
    creator: string;
}

export interface GetQnARequest {
    boardId: number;
}

export interface CreateQnARequest {
    boardId: number;
    answer: string;
}

export interface UpdateQnARequest {
    answerId: number;
    answer: string;
    deleteFileIds: number[];
}

export interface DeleteQnARequest {
    answerId: number;
}

export interface DownloadCompRsltsRequest {
    startDate: string;
    endDate: string;
}

export interface DownloadExpertRsltsRequest {
    startDate: string;
    endDate: string;
}

export interface DownloadCnsutsRequest {
    startDate: string;
    endDate: string;
}

export interface DownloadSurveyResponseRequest {
    startDate: string;
    endDate: string;
    id: number;
}

export interface GetCnsutsStatisticsRequest {
    startDate: string;
    endDate: string;
}

export interface GetSurveysStatisticsRequest {
    id: number;
    startDate: string;
    endDate: string;
}

// 콘텐츠 관리 - 메뉴 관리
export interface CreateMenuRequest {
    upMenuId: number;
    menuName: string;
    accessAuthedFlag: string;
    activeFlag: string;
    menuUrl: string | null;
    content: string | null;
}

export interface UpdateMenuRequest extends CreateMenuRequest {
    menuId: number;
}

export interface DeleteMenuRequest {
    menuId: number;
}

export interface UpdateMenuDisplayOrderRequest {
    menuId: number;
    displayOrder: number;
}

// 콘텐츠 관리 - 메인관리
export interface GetMainManagersRequest {
    type: number | null;
}

export interface GetMainManagerRequest {
    bannerId: number;
}

export interface DeleteMainManagerRequest {
    bannerId: number;
}

export interface CreateMainManagerRequest {
    title: string;
    type: string | number;
    subType: string | number | null;
    displayOrder: number;
    activeFlag: string;
}

export interface UpdateMainManagerRequest extends CreateMainManagerRequest {
    bannerId: number;
    deleteFiles: number[];
    deleteImage: number | null;
}

export interface GetPoliciesRequest {
    type: string | null;
    startDate: string | null;
    endDate: string | null;
}

export interface GetPolicyRequest {
    policyId: number;
}

export interface CreatePolicyRequest {
    title: string;
    content: string;
    type: string;
    activeFlag: string;
    displayOrder: number;
    startDate: string;
    endDate: string;
}

export interface UpdatePolicyRequest {
    policyId: number;
    title: string;
    content: string;
    type: string;
    activeFlag: string;
    displayOrder: number;
    startDate: string;
    endDate: string;
}

export interface DeletePolicyRequest {
    policyId: number;
}

export interface CreateCodeRequest {
    codeName: string;
    upCodeId: number;
    activeFlag: string;
}

export interface UpdateCodeRequest {
    codeId: number;
    codeName: string;
    upCodeId: number;
    activeFlag: string;
}

export interface DeleteCodeRequest {
    codeId: number;
}

export interface UpdateCodeDisplayOrderRequest {
    codeId: number;
    displayOrder: number;
}
